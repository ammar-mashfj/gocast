<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\LavaSale;
use App\Models\Payment;
use App\Models\Plan;
use App\Models\User;
use App\Models\WaitlistEntry;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\View\View;
use Spatie\Activitylog\Models\Activity;

/**
 * Every account on a paid plan, soonest to end first, and how each got there.
 *
 * Read-only. There is no plan history table, so "how they got it" and "last
 * change" are pieced together from what each grant path leaves behind:
 * lava_sales and payments for money, users.invite_id for invites, approved
 * access requests, and the User activity log (plan_id and plan_expires_at are
 * logged) for when the plan last moved and who moved it. A grant with none of
 * those behind it was made by hand.
 *
 * The activity log is also the only record of a plan that has ENDED:
 * plans:expire puts the account back on Free and clears the date. "Ended
 * recently" lists those, so a buyer whose paid month is over is still on
 * this page.
 *
 * Two corrections can be made from a row: the end date, and a lava.top
 * payment that arrived before the webhook existed (or under another email)
 * and was granted by hand. A recorded payment is only a record: it grants
 * nothing, and the page says who added it.
 */
class ProAccountController extends Controller
{
    /** How far back "Ended recently" looks. */
    public const ENDED_DAYS = 60;

    public function index(Request $request): View
    {
        $search = mb_strtolower(trim((string) $request->query('search', '')));
        $plans = Plan::all(['id', 'name', 'slug'])->keyBy('id');
        $free = $plans->first(fn (Plan $plan) => $plan->isFree());
        $paidIds = $plans->reject(fn (Plan $plan) => $plan->isFree())->keys();

        $current = User::query()
            ->whereIn('plan_id', $paidIds)
            ->with(['stations:id,user_id,name,slug'])
            ->get(['id', 'name', 'email', 'plan_id', 'plan_expires_at', 'invite_id', 'lava_subscription_contract_id', 'created_at']);

        $endedAt = $this->endedRecently($paidIds, $free?->id, $current->modelKeys());

        $ended = User::withTrashed()
            ->whereIn('id', array_keys($endedAt))
            ->with(['stations' => fn ($query) => $query->withTrashed()->select('id', 'user_id', 'name', 'slug')])
            ->get(['id', 'name', 'email', 'plan_id', 'plan_expires_at', 'invite_id', 'lava_subscription_contract_id', 'created_at', 'deleted_at']);

        $everyone = $current->concat($ended);
        $facts = $this->facts($everyone);

        $row = fn (User $user) => [
            'user' => $user,
            'plan' => $plans->get($endedAt[$user->id]['plan_id'] ?? $user->plan_id)?->name ?? '—',
            'until' => $user->plan_expires_at,
            'ended' => $endedAt[$user->id]['at'] ?? null,
            ...$facts[$user->id],
        ];

        $matches = fn (array $row) => $search === '' || str_contains(mb_strtolower(implode(' ', [
            $row['user']->email,
            $row['user']->name,
            ...$row['user']->stations->pluck('name'),
            ...$row['user']->stations->pluck('slug'),
        ])), $search);

        $currentRows = $current->map($row)->filter($matches)
            // Soonest end first; open-ended grants last.
            ->sortBy(fn (array $row) => $row['until']?->getTimestamp() ?? PHP_INT_MAX)
            ->values();

        $endedRows = $ended->map($row)->filter($matches)
            ->sortByDesc(fn (array $row) => $row['ended']->getTimestamp())
            ->values();

        return view('admin.pro-accounts', [
            'current' => $currentRows,
            'ended' => $endedRows,
            'search' => $search,
            'endedDays' => self::ENDED_DAYS,
            'totalPaid' => $current->count(),
            'endingSoon' => $current->filter(fn (User $user) => $user->plan_expires_at?->between(now(), now()->addDays(7)))->count(),
            'renewing' => $current->whereNotNull('lava_subscription_contract_id')->count(),
            'openEnded' => $current->whereNull('plan_expires_at')->count(),
        ]);
    }

    /** lava_sales.event_type of a payment an admin recorded by hand. */
    public const RECORDED = 'recorded';

    /**
     * Move a paid account's end date. Saved as the signed-in admin, so the
     * activity log (and "Last plan change") says who did it. Future only: a
     * past date is a downgrade, and that has its own paths.
     */
    public function updateUntil(Request $request, User $user): RedirectResponse
    {
        $data = $request->validate([
            'until' => ['required', 'date', 'after:today'],
        ]);

        if ($user->plan?->isFree() ?? true) {
            return back()->with('error', "{$user->email} is on Free; give them a plan from Stations first.");
        }

        // End of the chosen day, so "until 9 Jan" keeps 9 January.
        $until = Carbon::parse($data['until'])->endOfDay();
        $user->forceFill(['plan_expires_at' => $until])->save();

        return back()->with('status', "{$user->email} now has {$user->plan->name} until {$until->toFormattedDateString()}.");
    }

    /**
     * Record a lava.top payment that the webhook never saw. Changes nothing
     * about the account. The order id, when given, is lava.top's contract id,
     * which also stops a late webhook for the same order from granting twice.
     */
    public function recordLavaSale(Request $request, User $user): RedirectResponse
    {
        $data = $request->validate([
            'paid_on' => ['required', 'date', 'before_or_equal:today'],
            'amount' => ['required', 'numeric', 'min:0.01', 'max:100000'],
            'currency' => ['required', Rule::in(['USD', 'EUR', 'RUB'])],
            'kind' => ['required', Rule::in(['monthly', 'once'])],
            'months' => ['required_if:kind,once', 'nullable', 'integer', 'min:1', 'max:36'],
            'buyer_email' => ['nullable', 'email', 'max:255'],
            'order_id' => ['nullable', 'uuid', Rule::unique('lava_sales', 'contract_id')],
        ], [
            'order_id.unique' => 'That lava.top order is already on record.',
            'order_id.uuid' => 'The lava.top order id looks like 3cf32536-429c-473e-8fde-ae3403b35dd7.',
        ]);

        $admin = $request->user('admin');
        $monthly = $data['kind'] === 'monthly';
        $paidOn = Carbon::parse($data['paid_on'])->setTimeFrom(now());

        DB::transaction(function () use ($data, $user, $admin, $monthly, $paidOn) {
            $sale = new LavaSale([
                'contract_id' => $data['order_id'] ?? (string) Str::uuid(),
                'event_type' => self::RECORDED,
                'product_id' => config($monthly ? 'services.lava.subscription_product_id' : 'services.lava.pay_once_product_id'),
                'email' => ($data['buyer_email'] ?? null) ?: $user->email,
                'user_id' => $user->id,
                'amount' => $data['amount'],
                'currency' => $data['currency'],
                'months' => $monthly ? 1 : (int) $data['months'],
                'payload' => [
                    'recorded_by' => $admin?->email,
                    'recorded_at' => now()->toIso8601String(),
                    'order_id_given' => isset($data['order_id']),
                ],
            ]);
            // The day it was paid, not today: this row is the payment.
            $sale->created_at = $paidOn;
            $sale->save();
        });

        return back()->with('status', "Recorded a lava.top payment for {$user->email}. Their plan wasn't changed.");
    }

    /**
     * Accounts moved from a paid plan to Free in the last ENDED_DAYS and
     * still on Free, keyed by id: when, and which plan they had.
     *
     * @param  Collection<int, int>  $paidIds
     * @param  list<int>  $stillPaid
     * @return array<int, array{at: Carbon, plan_id: int}>
     */
    private function endedRecently(Collection $paidIds, ?int $freeId, array $stillPaid): array
    {
        if ($freeId === null) {
            return [];
        }

        $ended = [];

        Activity::query()
            ->where('subject_type', (new User)->getMorphClass())
            ->where('created_at', '>=', now()->subDays(self::ENDED_DAYS))
            ->oldest('id')
            ->get(['subject_id', 'attribute_changes', 'created_at'])
            ->each(function (Activity $activity) use ($paidIds, $freeId, &$ended) {
                $from = $activity->attribute_changes?->get('old')['plan_id'] ?? null;
                $to = $activity->attribute_changes?->get('attributes')['plan_id'] ?? null;

                if ($to === null) {
                    return;
                }

                if ((int) $to === $freeId && $from !== null && $paidIds->contains((int) $from)) {
                    $ended[$activity->subject_id] = ['at' => $activity->created_at, 'plan_id' => (int) $from];
                } else {
                    // Back on a paid plan (or moved some other way) after an
                    // earlier ending: that ending no longer describes them.
                    unset($ended[$activity->subject_id]);
                }
            });

        return array_diff_key($ended, array_flip($stillPaid));
    }

    /**
     * Per account: how they got the plan, their latest payment, the last
     * plan change, and the lava.top subscription state. Five queries for the
     * whole page, not five per row.
     *
     * @param  Collection<int, User>  $users
     * @return array<int, array<string, mixed>>
     */
    private function facts(Collection $users): array
    {
        $ids = $users->modelKeys();
        $byEmail = $users->keyBy(fn (User $user) => mb_strtolower($user->email));

        // Matched by account, or by email for a sale that couldn't find one
        // (granted by hand afterwards).
        $lava = LavaSale::query()
            ->whereIn('user_id', $ids)
            ->orWhere(fn ($query) => $query->whereNull('user_id')->whereIn('email', $byEmail->keys()))
            ->get(['id', 'user_id', 'email', 'event_type', 'product_id', 'amount', 'currency', 'months', 'payload', 'created_at'])
            ->groupBy(fn (LavaSale $sale) => $sale->user_id ?? $byEmail->get(mb_strtolower((string) $sale->email))?->id);

        $payments = Payment::query()
            ->whereIn('user_id', $ids)
            ->where('sandbox', false)
            ->whereNotNull('granted_at')
            ->whereNotIn('status', [Payment::STATUS_REFUNDING, Payment::STATUS_REFUNDED])
            ->get(['id', 'user_id', 'product_name', 'amount_usd', 'granted_at'])
            ->groupBy('user_id');

        $requests = WaitlistEntry::query()
            ->whereIn('user_id', $ids)
            ->where('status', WaitlistEntry::STATUS_APPROVED)
            ->get(['id', 'user_id', 'reviewed_at'])
            ->groupBy('user_id');

        $changes = Activity::query()
            ->where('subject_type', (new User)->getMorphClass())
            ->whereIn('subject_id', $ids)
            ->with('causer')
            ->latest('id')
            ->get(['id', 'subject_id', 'causer_type', 'causer_id', 'attribute_changes', 'created_at'])
            ->filter(fn (Activity $activity) => collect(['plan_id', 'plan_expires_at'])
                ->contains(fn (string $key) => array_key_exists($key, (array) $activity->attribute_changes?->get('attributes'))))
            ->groupBy('subject_id');

        $subscription = (string) config('services.lava.subscription_product_id');

        return $users->mapWithKeys(function (User $user) use ($lava, $payments, $requests, $changes, $subscription) {
            $sales = $lava->get($user->id, collect())->sortByDesc('created_at');
            $paid = $payments->get($user->id, collect())->sortByDesc('granted_at');
            $lastSale = $sales->first();
            $lastPaid = $paid->first();

            // The newest money wins; then an invite; then a request.
            $payment = match (true) {
                $lastSale && (! $lastPaid || $lastSale->created_at->gte($lastPaid->granted_at)) => [
                    'via' => 'lava.top',
                    'what' => $this->lavaProduct($lastSale, $subscription),
                    'amount' => $this->money($lastSale->amount, $lastSale->currency),
                    'at' => $lastSale->created_at,
                    'count' => $sales->count() + $paid->count(),
                    'recorded_by' => $lastSale->event_type === self::RECORDED ? ($lastSale->payload['recorded_by'] ?? 'an admin') : null,
                ],
                $lastPaid !== null => [
                    'via' => 'Digital currency',
                    'what' => $lastPaid->product_name,
                    'amount' => '$'.$lastPaid->amount_usd,
                    'at' => $lastPaid->granted_at,
                    'count' => $sales->count() + $paid->count(),
                    'recorded_by' => null,
                ],
                default => null,
            };

            $source = match (true) {
                $payment !== null => $payment['via'],
                $user->invite_id !== null => 'Invite',
                $requests->has($user->id) => 'Access request',
                default => 'By hand',
            };

            $change = $changes->get($user->id)?->first();

            return [$user->id => [
                'source' => $source,
                'payment' => $payment,
                'change' => $change ? [
                    'at' => $change->created_at,
                    'by' => $change->causer?->email ?? 'automatic',
                ] : null,
                // Renewing = lava.top will charge again. Cancelled = they had
                // the monthly subscription and it is gone, whoever ended it.
                'renewal' => match (true) {
                    $user->lava_subscription_contract_id !== null => 'renewing',
                    // Only a sale lava.top told us about: a recorded one says nothing
                    // about whether the subscription is still charging.
                    $sales->contains(fn (LavaSale $sale) => $sale->product_id === $subscription && $sale->event_type !== self::RECORDED) => 'cancelled',
                    default => null,
                },
            ]];
        })->all();
    }

    private function lavaProduct(LavaSale $sale, string $subscription): string
    {
        if ($sale->product_id === $subscription) {
            return $sale->event_type === 'subscription.recurring.payment.success' ? 'Monthly renewal' : 'Monthly';
        }

        return $sale->months ? "{$sale->months} months" : 'Other lava.top product';
    }

    private function money(?string $amount, ?string $currency): string
    {
        if ($amount === null) {
            return '—';
        }

        return match ($currency) {
            'USD', null => '$'.$amount,
            'EUR' => '€'.$amount,
            default => "{$amount} {$currency}",
        };
    }
}

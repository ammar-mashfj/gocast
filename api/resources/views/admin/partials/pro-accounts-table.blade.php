{{-- One table of /admin/pro. $rows come from ProAccountController::index. --}}
<h2 class="mb-2 mt-6 text-lg font-semibold">{{ $title }} <span class="opacity-50">({{ $rows->count() }})</span></h2>

<div class="card border border-base-300 bg-base-100 shadow-sm">
    <div class="card-body p-0">
        <div class="overflow-x-auto">
            <table class="table">
                <thead>
                    <tr>
                        <th>Account</th>
                        <th>Station</th>
                        <th>Plan</th>
                        <th>{{ $endedTable ? 'Ended' : 'Pro until' }}</th>
                        <th>How they got it</th>
                        <th>Last payment</th>
                        <th>Renewal</th>
                        <th>Last plan change</th>
                        <th class="text-right"></th>
                    </tr>
                </thead>
                <tbody>
                    @forelse ($rows as $row)
                        @php($user = $row['user'])
                        <tr class="hover:bg-base-200 align-top">
                            <td class="text-sm">
                                <a href="mailto:{{ $user->email }}" class="link link-hover font-medium">{{ $user->email }}</a>
                                @if ($user->name)
                                    <div class="text-xs opacity-60">{{ $user->name }}</div>
                                @endif
                                @if ($user->trashed())
                                    <div class="text-xs text-warning">deleted account</div>
                                @endif
                            </td>
                            <td class="text-sm">
                                @forelse ($user->stations as $station)
                                    <div><a href="{{ route('admin.stations.show', $station) }}" class="link link-hover">{{ $station->name }}</a></div>
                                @empty
                                    <span class="opacity-40">—</span>
                                @endforelse
                            </td>
                            <td class="whitespace-nowrap text-sm">{{ $row['plan'] }}</td>
                            <td class="whitespace-nowrap text-sm">
                                @if ($endedTable)
                                    <span title="{{ $row['ended'] }}">{{ $row['ended']->toFormattedDateString() }}</span>
                                @elseif ($row['until'])
                                    <span title="{{ $row['until'] }}" @class(['text-warning' => $row['until']->isBefore(now()->addDays(7))])>
                                        {{ $row['until']->toFormattedDateString() }}
                                    </span>
                                    <div class="text-xs opacity-60">{{ $row['until']->diffForHumans() }}</div>
                                @else
                                    <span class="opacity-60">No end date</span>
                                @endif
                            </td>
                            <td class="whitespace-nowrap text-sm">{{ $row['source'] }}</td>
                            <td class="whitespace-nowrap text-sm">
                                @if ($row['payment'])
                                    <div class="font-medium">{{ $row['payment']['amount'] }} · {{ $row['payment']['what'] }}</div>
                                    <div class="text-xs opacity-60">
                                        {{ $row['payment']['via'] }}, <span title="{{ $row['payment']['at'] }}">{{ $row['payment']['at']->toFormattedDateString() }}</span>
                                        @if ($row['payment']['count'] > 1)
                                            · {{ $row['payment']['count'] }} payments
                                        @endif
                                    </div>
                                    @if ($row['payment']['recorded_by'])
                                        <div class="text-xs opacity-60">recorded by {{ $row['payment']['recorded_by'] }}</div>
                                    @endif
                                @else
                                    <span class="opacity-40">—</span>
                                @endif
                            </td>
                            <td class="whitespace-nowrap text-sm">
                                @if ($row['renewal'] === 'renewing')
                                    <span class="badge badge-success badge-sm">Renewing</span>
                                @elseif ($row['renewal'] === 'cancelled')
                                    <span class="badge badge-ghost badge-sm">Cancelled</span>
                                @else
                                    <span class="opacity-40">—</span>
                                @endif
                            </td>
                            <td class="whitespace-nowrap text-sm">
                                @if ($row['change'])
                                    <span title="{{ $row['change']['at'] }}">{{ $row['change']['at']->toFormattedDateString() }}</span>
                                    <div class="text-xs opacity-60">{{ $row['change']['by'] }}</div>
                                @else
                                    <span class="opacity-40">—</span>
                                @endif
                            </td>
                            <td class="text-right">
                                <button type="button" class="btn btn-outline btn-xs"
                                        onclick="document.getElementById('pro-edit-{{ $user->id }}').showModal()">
                                    Edit
                                </button>

                                {{-- One dialog per row, as on Stations: no script, and
                                     showModal() keeps the table's overflow from clipping it. --}}
                                <dialog id="pro-edit-{{ $user->id }}" class="modal">
                                    <div class="modal-box text-left">
                                        <h3 class="text-lg font-semibold">{{ $user->email }}</h3>

                                        @unless ($endedTable)
                                            <form method="POST" action="{{ route('admin.pro.until', $user) }}" class="mt-4 space-y-2">
                                                @csrf
                                                <h4 class="font-medium">Pro until</h4>
                                                <div class="flex items-end gap-2">
                                                    <input type="date" name="until" required
                                                           min="{{ now()->addDay()->toDateString() }}"
                                                           value="{{ $row['until']?->toDateString() }}"
                                                           class="input input-sm">
                                                    <button type="submit" class="btn btn-primary btn-sm">Save date</button>
                                                </div>
                                                <p class="text-xs opacity-60">Changes the end date only. No email is sent.</p>
                                            </form>
                                            <div class="divider my-4"></div>
                                        @endunless

                                        <form method="POST" action="{{ route('admin.pro.lava-sale', $user) }}" class="space-y-3 {{ $endedTable ? 'mt-4' : '' }}">
                                            @csrf
                                            <h4 class="font-medium">Record a lava.top payment</h4>
                                            <p class="text-xs opacity-60">
                                                For a payment the webhook never saw: paid before it existed, or with another email.
                                                Use the date and amount from lava.top's order list. This only records it; the plan isn't changed.
                                            </p>
                                            <div class="grid grid-cols-2 gap-2">
                                                <label class="floating-label">
                                                    <span>Paid on</span>
                                                    <input type="date" name="paid_on" required max="{{ now()->toDateString() }}" class="input input-sm w-full">
                                                </label>
                                                <div class="flex gap-1">
                                                    <label class="floating-label grow">
                                                        <span>Amount</span>
                                                        <input type="number" name="amount" step="0.01" min="0.01" required placeholder="Amount" class="input input-sm w-full">
                                                    </label>
                                                    <select name="currency" class="select select-sm w-20">
                                                        <option>USD</option>
                                                        <option>EUR</option>
                                                        <option>RUB</option>
                                                    </select>
                                                </div>
                                                <select name="kind" class="select select-sm w-full">
                                                    <option value="monthly">Monthly subscription</option>
                                                    <option value="once">Pay once</option>
                                                </select>
                                                <label class="floating-label">
                                                    <span>Months (pay once)</span>
                                                    <input type="number" name="months" min="1" max="36" placeholder="Months (pay once)" class="input input-sm w-full">
                                                </label>
                                                <label class="floating-label col-span-2">
                                                    <span>Email on the lava.top order, if different</span>
                                                    <input type="email" name="buyer_email" placeholder="Email on the lava.top order, if different" class="input input-sm w-full">
                                                </label>
                                                <label class="floating-label col-span-2">
                                                    <span>lava.top order id (optional)</span>
                                                    <input type="text" name="order_id" placeholder="lava.top order id (optional)" class="input input-sm w-full font-mono">
                                                </label>
                                            </div>
                                            <button type="submit" class="btn btn-primary btn-sm">Record payment</button>
                                        </form>

                                        <div class="modal-action">
                                            <form method="dialog"><button class="btn btn-ghost btn-sm">Close</button></form>
                                        </div>
                                    </div>
                                    <form method="dialog" class="modal-backdrop"><button>close</button></form>
                                </dialog>
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="9" class="py-10 text-center opacity-60">{{ $empty }}</td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
    </div>
</div>

<?php

use App\Models\Admin;
use App\Models\LavaSale;
use App\Models\Payment;
use App\Models\Plan;
use App\Models\Station;
use App\Models\User;

beforeEach(function () {
    test()->withoutVite();

    test()->admin = Admin::factory()->create(['email' => 'boss@example.test']);
    test()->actingAs(test()->admin, 'admin');
});

it('lists paid accounts with their end date and station, and leaves Free out', function () {
    $pro = User::factory()->onPlan('pro')->create(['email' => 'paid@example.test', 'plan_expires_at' => now()->addDays(20)]);
    Station::factory()->for($pro)->create(['name' => 'Paid FM']);
    User::factory()->create(['email' => 'free@example.test']);

    $this->get(route('admin.pro.index'))
        ->assertOk()
        ->assertSee('paid@example.test')
        ->assertSee('Paid FM')
        ->assertSee(now()->addDays(20)->toFormattedDateString())
        ->assertDontSee('free@example.test');
});

it('shows a lava.top subscriber as renewing, with the payment', function () {
    $user = User::factory()->onPlan('pro')->create([
        'email' => 'sub@example.test',
        'plan_expires_at' => now()->addMonth(),
        'lava_subscription_contract_id' => (string) Str::uuid(),
    ]);
    LavaSale::factory()->create(['user_id' => $user->id, 'email' => $user->email]);

    $this->get(route('admin.pro.index'))
        ->assertOk()
        ->assertSeeInOrder(['sub@example.test', 'lava.top', '$20.00 · Monthly', 'Renewing']);
});

it('marks a subscription that is gone as cancelled', function () {
    $user = User::factory()->onPlan('pro')->create(['email' => 'quit@example.test', 'plan_expires_at' => now()->addDays(10)]);
    LavaSale::factory()->create(['user_id' => $user->id, 'email' => $user->email]);

    $this->get(route('admin.pro.index'))
        ->assertOk()
        ->assertSeeInOrder(['quit@example.test', 'Cancelled']);
});

it('matches a lava.top sale with no account by email', function () {
    User::factory()->onPlan('pro')->create(['email' => 'byhand@example.test', 'plan_expires_at' => now()->addYear()]);
    LavaSale::factory()->create(['email' => 'BYHAND@example.test', 'amount' => '99.00', 'months' => 12, 'product_id' => (string) Str::uuid()]);

    $this->get(route('admin.pro.index'))
        ->assertOk()
        ->assertSeeInOrder(['byhand@example.test', 'lava.top', '$99.00 · 12 months']);
});

it('shows a digital-currency payment', function () {
    $user = User::factory()->onPlan('pro')->create(['email' => 'coin@example.test', 'plan_expires_at' => now()->addMonths(3)]);
    Payment::factory()->create([
        'user_id' => $user->id,
        'product_name' => 'Pro — 3 months',
        'amount_usd' => '39.00',
        'sandbox' => false,
        'status' => Payment::STATUS_PAID,
        'granted_at' => now(),
    ]);

    $this->get(route('admin.pro.index'))
        ->assertOk()
        ->assertSeeInOrder(['coin@example.test', 'Digital currency', '$39.00 · Pro — 3 months']);
});

it('says a grant with nothing behind it was made by hand, and who changed the plan last', function () {
    $user = User::factory()->create(['email' => 'gift@example.test']);

    // As the admin, so the activity log records them as the causer.
    $user->update(['plan_id' => Plan::where('slug', 'pro')->value('id'), 'plan_expires_at' => now()->addMonth()]);

    $this->get(route('admin.pro.index'))
        ->assertOk()
        ->assertSeeInOrder(['gift@example.test', 'By hand', 'boss@example.test']);
});

it('lists accounts that went back to Free recently, but not long ago', function () {
    $pro = Plan::where('slug', 'pro')->value('id');
    $free = Plan::where('slug', 'free')->value('id');

    $recent = User::factory()->create(['email' => 'lapsed@example.test', 'plan_id' => $pro, 'plan_expires_at' => now()->subDay()]);
    $recent->update(['plan_id' => $free, 'plan_expires_at' => null]);

    $old = User::factory()->create(['email' => 'ancient@example.test', 'plan_id' => $pro]);
    $old->update(['plan_id' => $free]);
    $old->activitiesAsSubject()->update(['created_at' => now()->subDays(90)]);

    // Ended, then bought again: belongs in the paid table only.
    $back = User::factory()->create(['email' => 'back@example.test', 'plan_id' => $pro]);
    $back->update(['plan_id' => $free]);
    $back->update(['plan_id' => $pro]);

    $this->get(route('admin.pro.index'))
        ->assertOk()
        ->assertSeeInOrder(['Ended in the last', 'lapsed@example.test'])
        ->assertDontSee('ancient@example.test')
        ->assertSeeInOrder(['On a paid plan now', 'back@example.test', 'Ended in the last']);
});

it('searches by email and station name', function () {
    $one = User::factory()->onPlan('pro')->create(['email' => 'needle@example.test']);
    Station::factory()->for($one)->create(['name' => 'Needle FM']);
    User::factory()->onPlan('pro')->create(['email' => 'hay@example.test']);

    $this->get(route('admin.pro.index', ['search' => 'needle fm']))
        ->assertOk()
        ->assertSee('needle@example.test')
        ->assertDontSee('hay@example.test');
});

it('moves the end date and logs it as the admin', function () {
    $user = User::factory()->onPlan('pro')->create(['email' => 'move@example.test', 'plan_expires_at' => now()->addDays(3)]);
    $target = now()->addDays(40)->toDateString();

    $this->post(route('admin.pro.until', $user), ['until' => $target])
        ->assertRedirect()
        ->assertSessionHas('status');

    expect($user->fresh()->plan_expires_at->toDateString())->toBe($target);

    $this->get(route('admin.pro.index'))
        ->assertSeeInOrder(['move@example.test', now()->addDays(40)->toFormattedDateString(), 'boss@example.test']);
});

it('refuses a past end date, and an account on Free', function () {
    $user = User::factory()->onPlan('pro')->create(['plan_expires_at' => now()->addDays(3)]);

    $this->post(route('admin.pro.until', $user), ['until' => now()->subDay()->toDateString()])
        ->assertSessionHasErrors('until');

    $free = User::factory()->create();

    $this->post(route('admin.pro.until', $free), ['until' => now()->addMonth()->toDateString()])
        ->assertSessionHas('error');

    expect($free->fresh()->plan_expires_at)->toBeNull();
});

it('records a lava.top payment on its real date without touching the plan', function () {
    $until = now()->addMonths(11)->startOfSecond();
    $user = User::factory()->onPlan('pro')->create(['email' => 'early@example.test', 'plan_expires_at' => $until]);
    $order = (string) Str::uuid();

    $this->post(route('admin.pro.lava-sale', $user), [
        'paid_on' => '2026-11-06',
        'amount' => '99',
        'currency' => 'USD',
        'kind' => 'once',
        'months' => 12,
        'order_id' => $order,
    ])->assertRedirect()->assertSessionHas('status');

    $sale = LavaSale::where('contract_id', $order)->sole();
    expect($sale->user_id)->toBe($user->id)
        ->and($sale->created_at->toDateString())->toBe('2026-11-06')
        ->and($sale->payload['recorded_by'])->toBe('boss@example.test')
        ->and($user->fresh()->plan_expires_at->equalTo($until))->toBeTrue();

    $this->get(route('admin.pro.index'))
        ->assertSeeInOrder(['early@example.test', 'lava.top', '$99.00 · 12 months', 'Nov 6, 2026', 'recorded by boss@example.test']);

    // The same order twice is refused.
    $this->post(route('admin.pro.lava-sale', $user), [
        'paid_on' => '2026-11-06', 'amount' => '99', 'currency' => 'USD', 'kind' => 'once', 'months' => 12, 'order_id' => $order,
    ])->assertSessionHasErrors('order_id');
});

it('does not call a recorded monthly payment cancelled', function () {
    $user = User::factory()->onPlan('pro')->create(['email' => 'monthly@example.test', 'plan_expires_at' => now()->addDays(5)]);

    $this->post(route('admin.pro.lava-sale', $user), [
        'paid_on' => now()->subDays(25)->toDateString(), 'amount' => '20', 'currency' => 'USD', 'kind' => 'monthly',
    ])->assertSessionHasNoErrors();

    $this->get(route('admin.pro.index'))
        ->assertSee('$20.00 · Monthly')
        ->assertDontSee('Cancelled');
});

it('refuses a payment dated in the future', function () {
    $user = User::factory()->onPlan('pro')->create();

    $this->post(route('admin.pro.lava-sale', $user), [
        'paid_on' => now()->addDay()->toDateString(), 'amount' => '20', 'currency' => 'USD', 'kind' => 'monthly',
    ])->assertSessionHasErrors('paid_on');

    expect(LavaSale::count())->toBe(0);
});

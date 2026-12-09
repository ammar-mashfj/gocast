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

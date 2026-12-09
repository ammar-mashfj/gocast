@extends('admin.layout')

@section('title', 'Pro accounts')

@section('content')
    <div class="stats mb-6 w-full border border-base-300 bg-base-100 shadow-sm max-sm:stats-vertical">
        <div class="stat">
            <div class="stat-title">On a paid plan</div>
            <div class="stat-value">{{ $totalPaid }}</div>
            <div class="stat-desc">{{ $openEnded }} with no end date</div>
        </div>
        <div class="stat">
            <div class="stat-title">Ending in 7 days</div>
            <div class="stat-value {{ $endingSoon > 0 ? 'text-warning' : '' }}">{{ $endingSoon }}</div>
        </div>
        <div class="stat">
            <div class="stat-title">Renewing monthly</div>
            <div class="stat-value">{{ $renewing }}</div>
            <div class="stat-desc">lava.top subscription on</div>
        </div>
        <div class="stat">
            <div class="stat-title">Ended recently</div>
            <div class="stat-value">{{ $ended->count() }}</div>
            <div class="stat-desc">back on Free in the last {{ $endedDays }} days</div>
        </div>
    </div>

    @if ($errors->any())
        <div role="alert" class="alert alert-error alert-soft mb-6">
            <ul class="list-disc pl-4">
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <form method="GET" action="{{ route('admin.pro.index') }}" class="mb-4 flex flex-wrap items-end gap-2">
        <label class="floating-label">
            <span>Search</span>
            <input type="search" name="search" value="{{ $search }}" placeholder="Email, name or station"
                   class="input input-sm w-72 max-w-full">
        </label>
        <button type="submit" class="btn btn-sm btn-primary">Search</button>
        @if ($search !== '')
            <a href="{{ route('admin.pro.index') }}" class="btn btn-ghost btn-sm">Clear</a>
        @endif
    </form>

    @include('admin.partials.pro-accounts-table', [
        'rows' => $current,
        'title' => 'On a paid plan now',
        'empty' => $search !== '' ? 'No paid accounts match.' : 'No accounts on a paid plan.',
        'endedTable' => false,
    ])

    @include('admin.partials.pro-accounts-table', [
        'rows' => $ended,
        'title' => "Ended in the last {$endedDays} days",
        'empty' => $search !== '' ? 'No ended accounts match.' : 'Nobody has gone back to Free recently.',
        'endedTable' => true,
    ])
@endsection

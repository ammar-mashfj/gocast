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
                        </tr>
                    @empty
                        <tr>
                            <td colspan="8" class="py-10 text-center opacity-60">{{ $empty }}</td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
    </div>
</div>

<?php

use App\Models\Station;
use App\Models\User;
use App\Services\ListenerAnalytics;
use Illuminate\Support\Facades\Redis;

/*
 * A station's own website player (not ours) must be able to open, beat and end
 * a listener session from the browser, while every other API route keeps
 * answering browsers from gocast.fm alone.
 */

beforeEach(function () {
    config(['cors.allowed_origins' => ['https://gocast.fm']]);

    $this->station = Station::factory()->for(User::factory(), 'user')->create(['slug' => 'corsfm']);

    $analytics = app(ListenerAnalytics::class);
    foreach (ListenerAnalytics::TRANSPORTS as $transport) {
        Redis::del($analytics->liveKey($this->station->id, $transport));
    }
    Redis::del("listeners:{$this->station->id}");

    $this->origin = 'https://app.ilinq.net';
});

function listenerPreflight($test, string $uri, string $origin)
{
    return $test->call('OPTIONS', $uri, [], [], [], [
        'HTTP_ORIGIN' => $origin,
        'HTTP_ACCESS_CONTROL_REQUEST_METHOD' => 'POST',
        'HTTP_ACCESS_CONTROL_REQUEST_HEADERS' => 'content-type',
    ]);
}

it('answers the preflight for all three listener endpoints from any origin', function (string $uri) {
    listenerPreflight($this, $uri, $this->origin)
        ->assertNoContent()
        ->assertHeader('Access-Control-Allow-Origin', '*')
        ->assertHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
        ->assertHeader('Access-Control-Allow-Headers', 'content-type')
        ->assertHeaderMissing('Access-Control-Allow-Credentials');
})->with([
    'listen' => '/api/public/stations/corsfm/listen',
    'beat' => '/api/public/listen/abc123/beat',
    'end' => '/api/public/listen/abc123/end',
]);

it('allows whatever headers the player asks to send', function () {
    $this->call('OPTIONS', '/api/public/stations/corsfm/listen', [], [], [], [
        'HTTP_ORIGIN' => $this->origin,
        'HTTP_ACCESS_CONTROL_REQUEST_METHOD' => 'POST',
        'HTTP_ACCESS_CONTROL_REQUEST_HEADERS' => 'content-type,x-requested-with',
    ])->assertNoContent()->assertHeader('Access-Control-Allow-Headers', 'content-type,x-requested-with');

    // A preflight that names no headers still gets a sensible list.
    $this->call('OPTIONS', '/api/public/stations/corsfm/listen', [], [], [], [
        'HTTP_ORIGIN' => $this->origin,
        'HTTP_ACCESS_CONTROL_REQUEST_METHOD' => 'POST',
    ])->assertNoContent()->assertHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
});

it('lets another site run a whole listening session', function () {
    $headers = ['Origin' => $this->origin];

    $token = $this->postJson('/api/public/stations/corsfm/listen', ['transport' => 'hls'], $headers)
        ->assertCreated()
        ->assertHeader('Access-Control-Allow-Origin', '*')
        ->assertHeaderMissing('Access-Control-Allow-Credentials')
        ->json('data.token');

    $this->getJson('/api/public/stations/corsfm/listeners')->assertJsonPath('data.count', 1);

    $this->postJson("/api/public/listen/{$token}/beat", [], $headers)
        ->assertNoContent()
        ->assertHeader('Access-Control-Allow-Origin', '*');

    $this->postJson("/api/public/listen/{$token}/end", [], $headers)
        ->assertNoContent()
        ->assertHeader('Access-Control-Allow-Origin', '*');

    $this->getJson('/api/public/stations/corsfm/listeners')->assertJsonPath('data.count', 0);
});

it('keeps the header on an error so the player can read it', function () {
    // An expired session is a 404 the player is meant to act on (open a new
    // one); without the header the browser hides it as a network error.
    $this->postJson('/api/public/listen/nope/beat', [], ['Origin' => $this->origin])
        ->assertNotFound()
        ->assertHeader('Access-Control-Allow-Origin', '*');
});

it('keeps the header on an unknown station', function () {
    $this->postJson('/api/public/stations/no-such-station/listen', [], ['Origin' => $this->origin])
        ->assertNotFound()
        ->assertHeader('Access-Control-Allow-Origin', '*');
});

it('keeps every other route on the gocast.fm-only rule', function (string $uri) {
    // With one allowed origin the stock handler names it whoever asks, and
    // the browser refuses because it is not the caller's own origin.
    $refused = listenerPreflight($this, $uri, $this->origin);
    expect($refused->headers->get('Access-Control-Allow-Origin'))->toBe('https://gocast.fm');

    // Our own site still gets the credentialed answer it relies on.
    listenerPreflight($this, $uri, 'https://gocast.fm')
        ->assertHeader('Access-Control-Allow-Origin', 'https://gocast.fm')
        ->assertHeader('Access-Control-Allow-Credentials', 'true');
})->with([
    'public listeners' => '/api/public/stations/corsfm/listeners',
    'public station' => '/api/public/stations/corsfm',
    'authenticated' => '/api/stations/corsfm/listeners',
]);

it('lets a full room on one IP open sessions within a minute', function () {
    foreach (range(1, 120) as $i) {
        $this->postJson('/api/public/stations/corsfm/listen')->assertCreated();
    }

    // The player is told to wait Retry-After seconds, so another site has to
    // be able to read it: the header is set and exposed.
    $this->postJson('/api/public/stations/corsfm/listen', [], ['Origin' => $this->origin])
        ->assertTooManyRequests()
        ->assertHeader('Retry-After')
        ->assertHeader('Access-Control-Allow-Origin', '*')
        ->assertHeader('Access-Control-Expose-Headers', 'Retry-After');
});

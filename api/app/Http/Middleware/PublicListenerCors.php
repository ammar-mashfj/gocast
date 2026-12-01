<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Lets any website's player report its listeners: CORS for the three listener
 * session endpoints only, open to every origin, without credentials.
 *
 * The rest of the API answers browsers from `gocast.fm` alone (config/cors.php,
 * with credentials, because the dashboard authenticates with a cookie). These
 * three are different: they are anonymous, they read nothing private, and
 * anyone can already call them with curl, so an origin allow-list would
 * protect nothing and would need editing for every station that runs its own
 * player. `*` also tells browsers never to attach cookies, so a page on another
 * site cannot reach an account through them.
 *
 * Registered globally and ahead of Laravel's HandleCors, which is told to skip
 * these paths: a preflight never reaches a route (the router answers OPTIONS
 * itself, without route middleware), and two CORS answers on one response
 * would contradict each other.
 */
class PublicListenerCors
{
    /** The listener session endpoints, as `Request::is()` patterns. */
    public const PATHS = [
        'api/public/stations/*/listen',
        'api/public/listen/*/beat',
        'api/public/listen/*/end',
    ];

    public static function matches(Request $request): bool
    {
        return $request->is(...self::PATHS);
    }

    public function handle(Request $request, Closure $next): Response
    {
        if (! self::matches($request)) {
            return $next($request);
        }

        if ($request->isMethod('OPTIONS') && $request->headers->has('Access-Control-Request-Method')) {
            // Whatever headers the player wants to send are fine: nothing here
            // reads a header, and without credentials none can carry identity.
            // Echoing them means a player that adds its own (X-Requested-With,
            // a tracing header) is not silently refused by the browser.
            $headers = $request->headers->get('Access-Control-Request-Headers') ?: 'Content-Type, Accept';

            return response('', 204, [
                'Access-Control-Allow-Origin' => '*',
                'Access-Control-Allow-Methods' => 'POST, OPTIONS',
                'Access-Control-Allow-Headers' => $headers,
                'Access-Control-Max-Age' => '86400',
                'Vary' => 'Access-Control-Request-Headers',
            ]);
        }

        $response = $next($request);
        $response->headers->set('Access-Control-Allow-Origin', '*');

        // A browser hides every response header outside a short safelist from
        // another origin. Retry-After is how a throttled player knows how long
        // to back off, so it has to be named here or the 429 is unactionable.
        $response->headers->set('Access-Control-Expose-Headers', 'Retry-After');

        return $response;
    }
}

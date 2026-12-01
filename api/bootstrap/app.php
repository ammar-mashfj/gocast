<?php

use App\Http\Middleware\EnsureEmailIsVerified;
use App\Http\Middleware\FlagCallbackDomains;
use App\Http\Middleware\PublicListenerCors;
use App\Http\Middleware\UseAuthTokenCookie;
use App\Http\Middleware\VerifyIcecastCallback;
use App\Http\Middleware\VerifyInternalKey;
use App\Services\InviteException;
use App\Services\StationLifecycleException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\HandleCors;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Sentry\Laravel\Integration;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
        then: function () {
            // The admin panel is registered on its own terms rather than
            // nested inside web.php: separate file, separate prefix, separate
            // guard. `web` is here for the session and CSRF the login form
            // and the panel's POST actions need.
            Route::middleware('web')
                ->prefix('admin')
                ->name('admin.')
                ->group(base_path('routes/admin.php'));
        },
    )
    // `/broadcasting/auth` signs a client's subscription to a private channel,
    // so it has to authenticate the same way every other API call does — and
    // ours does NOT authenticate the way Laravel assumes.
    //
    // The default registration puts this route on the `web` stack. Our browser
    // clients carry a `token` COOKIE, not a session and not an Authorization
    // header; `UseAuthTokenCookie` is what turns that cookie into the bearer
    // header Sanctum reads, and it is prepended to the `api` group only (see
    // withMiddleware below). Left on `web`, the cookie never becomes a bearer,
    // Sanctum sees a guest, and EVERY private subscription 401s — while every
    // ordinary API request keeps working, which is what makes it look like a
    // broadcasting problem rather than a middleware one.
    ->withBroadcasting(
        __DIR__.'/../routes/channels.php',
        ['middleware' => ['api', 'auth:sanctum']],
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // Host nginx talks to PHP-FPM over a unix socket and resolves the
        // real client address itself (conf.d/cloudflare-realip.conf), so
        // REMOTE_ADDR is already the visitor and nothing in front of Laravel
        // needs trusting. Only loopback is trusted, for local tooling.
        //
        // This used to be '*', on the assumption that Caddy was the only
        // thing that could reach Laravel. Under native nginx the origin is
        // internet-facing, and '*' let anyone who connected to it directly
        // pick their own `$request->ip()` with a forged X-Forwarded-For —
        // walking straight past every IP-keyed rate limit and the login
        // lockout. Do not widen this without a proxy that overwrites the
        // header in front of every route to the app.
        $middleware->trustProxies(
            at: ['127.0.0.1', '::1'],
            headers: Request::HEADER_X_FORWARDED_FOR
                | Request::HEADER_X_FORWARDED_HOST
                | Request::HEADER_X_FORWARDED_PORT
                | Request::HEADER_X_FORWARDED_PROTO,
        );

        $middleware->alias([
            'internal' => VerifyInternalKey::class,
            'icecast.callback' => VerifyIcecastCallback::class,
            // Override Laravel's default so verification 403s carry a stable
            // `code: "email_unverified"` — frontend distinguishes from policy
            // 403s without string-matching the English message.
            'verified' => EnsureEmailIsVerified::class,
        ]);

        $middleware->api(prepend: [
            UseAuthTokenCookie::class,
        ]);

        // The listener session endpoints answer CORS for any origin, so a
        // station's own website player can report its listeners. Global and
        // first, because a preflight never reaches route middleware; the
        // stock handler skips those paths so the two never both answer.
        // See PublicListenerCors.
        $middleware->prepend(PublicListenerCors::class);
        HandleCors::skipWhen(fn (Request $request) => PublicListenerCors::matches($request));

        // Telegram alert when input carries an out-of-band callback host
        // (dnslog.cn and friends) — the SSRF bait of the 2026-10-27 probe.
        // Observe only; see FlagCallbackDomains.
        $middleware->api(append: [FlagCallbackDomains::class]);
        $middleware->web(append: [FlagCallbackDomains::class]);

        // One-click unsubscribe (RFC 8058). Gmail and Apple Mail POST to the
        // List-Unsubscribe-Post URL from their own infrastructure: no session,
        // no cookie, no CSRF token, and no way to obtain one. The route is
        // signed instead, which is a stronger guarantee than the token it
        // replaces — the URL cannot be forged at all, whereas CSRF only
        // protects a request the browser makes on somebody's behalf.
        $middleware->validateCsrfTokens(except: [
            'unsubscribe',
        ]);

        // The API has no login page, so Laravel's default `route('login')`
        // target does not exist and would throw. Only the admin panel has a
        // browser login, so only admin paths get a redirect; everything else
        // keeps today's behaviour (a 401 for JSON callers).
        $middleware->redirectGuestsTo(
            fn (Request $request) => $request->is('admin', 'admin/*') ? route('admin.login') : null,
        );

        // Same reasoning in reverse: an already-signed-in admin who opens the
        // login page belongs in the panel, not on the API's welcome page.
        $middleware->redirectUsersTo(
            fn (Request $request) => $request->is('admin', 'admin/*') ? route('admin.stations.index') : '/',
        );
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        Integration::handles($exceptions);

        // Only the faults are worth waking someone for. A plan limit, a stop
        // refused mid-broadcast or a used invite code is the system working as
        // designed; a container that died at boot is not. Without this split,
        // start-failure reporting would be buried under refusals that are
        // supposed to happen.
        //
        // This has to be dontReportWhen, not a reportable() returning false:
        // reportable callbacks run in registration order, and Sentry's (above)
        // has already sent the event by the time a later one says "don't".
        // dontReportWhen is checked before any callback runs.
        $exceptions->dontReportWhen(fn (Throwable $e) => ($e instanceof StationLifecycleException || $e instanceof InviteException)
            && $e->status < 500);

        // Station start/stop refusals are expected outcomes, not faults:
        // a plan without a free slot, or a stop attempted mid-broadcast.
        // Rendering them here keeps the controllers free of try/catch and
        // gives the SPA a stable `code` to branch on (upsell vs "end your
        // broadcast first") instead of matching on English text.
        $exceptions->render(function (StationLifecycleException $e, Request $request) {
            if (! $request->expectsJson()) {
                return null;
            }

            return response()->json([
                'message' => $e->getMessage(),
                'code' => $e->errorCode,
            ], $e->status);
        });

        // Same contract for invites: a used or expired code is an expected
        // outcome with a stable `code`, not a fault. `errors.invite_code` is
        // there so the register page can treat it like any other field error.
        // Always JSON, whatever the Accept header: the exception is only ever
        // thrown from API routes, and falling through to the default handler
        // would turn a 404/422 into a 500 page for a browser opening the
        // invite URL directly.
        $exceptions->render(function (InviteException $e, Request $request) {
            return response()->json([
                'message' => $e->getMessage(),
                'code' => $e->errorCode,
                'errors' => ['invite_code' => [$e->getMessage()]],
            ], $e->status);
        });
    })->create();

---
feature: Web app shared frontend layer (Next.js shell, config, providers, hooks, UI kit)
verified: 2026-10-18 against 73158c8 plus uncommitted work (feat/dashboard-design)
sources:
  - client/package.json
  - client/next.config.ts
  - client/tsconfig.json
  - client/eslint.config.mjs
  - client/postcss.config.mjs
  - client/components.json
  - client/playwright.config.ts
  - client/.env.example
  - client/proxy.ts
  - client/instrumentation.ts
  - client/instrumentation-client.ts
  - client/sentry.server.config.ts
  - client/sentry.edge.config.ts
  - client/components/common/RootDocument.tsx
  - client/app/globals.css
  - client/components/common/NotFoundView.tsx
  - client/components/common/ErrorView.tsx
  - client/app/global-error.tsx
  - client/app/manifest.ts
  - client/app/robots.ts
  - client/app/dashboard/layout.tsx
  - client/app/dashboard/error.tsx
  - client/app/dashboard/settings/layout.tsx
  - client/app/auth/layout.tsx
  - client/app/[locale]/(marketing)/layout.tsx
  - client/app/hls-proxy/[...path]/route.ts
  - client/app/station/[slug]/getStation.ts
  - client/actions/auth.ts
  - client/lib/env.ts
  - client/lib/axios.ts
  - client/lib/api-server.ts
  - client/lib/public-api.ts
  - client/lib/station-server.ts
  - client/lib/session.ts
  - client/lib/cookies.ts
  - client/lib/utils.ts
  - client/lib/format.ts
  - client/lib/programme.ts
  - client/lib/echo.ts
  - client/lib/notifications.ts
  - client/lib/embed.ts
  - client/lib/seo.ts
  - client/lib/hlsRecovery.ts
  - client/interfaces/User.ts
  - client/interfaces/Plan.ts
  - client/interfaces/Station.ts
  - client/interfaces/StationStatus.ts
  - client/interfaces/StreamSession.ts
  - client/interfaces/Playlist.ts
  - client/interfaces/Track.ts
  - client/interfaces/Audience.ts
  - client/interfaces/Notification.ts
  - client/contexts/AccountContext.tsx
  - client/contexts/StationContext.tsx
  - client/contexts/ProCheckoutContext.tsx
  - client/contexts/RealtimeContext.tsx
  - client/contexts/BroadcastContext.tsx
  - client/hooks/useStationStatus.ts
  - client/hooks/usePublicStationStats.ts
  - client/hooks/useListenerCount.ts
  - client/hooks/useListenerSession.ts
  - client/hooks/useBroadcastStats.ts
  - client/hooks/useNotifications.ts
  - client/hooks/useStreamPlayback.ts
  - client/hooks/useTrackProgress.ts
  - client/hooks/useSignOut.ts
  - client/hooks/useDocumentTitle.ts
  - client/hooks/useMounted.ts
  - client/hooks/use-mobile.ts
  - client/components/ui/button.tsx
  - client/components/ui/badge.tsx
  - client/components/ui/card.tsx
  - client/components/ui/dialog.tsx
  - client/components/ui/sheet.tsx
  - client/components/ui/sidebar.tsx
  - client/components/ui/select.tsx
  - client/components/ui/slider.tsx
  - client/components/ui/tooltip.tsx
  - client/components/ui/sonner.tsx
  - client/components/ui/input.tsx
  - client/components/ui/textarea.tsx
  - client/components/ui/switch.tsx
  - client/components/ui/empty.tsx
  - client/components/ui/popover.tsx
  - client/components/ui/skeleton.tsx
  - client/components/ui/avatar.tsx
  - api/app/Http/Middleware/UseAuthTokenCookie.php
  - api/config/cors.php
  - client/app/dashboard.css
  - client/vitest.config.mts
  - client/vitest.setup.ts
  - client/contexts/StationStatusContext.tsx
  - client/hooks/useStationStatusPoll.ts
  - client/hooks/useStationPower.ts
  - client/hooks/useCountUp.ts
  - client/hooks/useAccessRequest.ts
  - client/hooks/useEmailVerification.ts
  - client/components/ds/Button.tsx
  - client/components/ds/Card.tsx
  - client/components/ds/ChoiceCards.tsx
  - client/components/ds/ConfirmDialog.tsx
  - client/components/ds/CopyField.tsx
  - client/lib/clipboard.ts
  - client/components/ds/DayToggle.tsx
  - client/components/ds/Dialog.tsx
  - client/components/ds/Disclosure.tsx
  - client/components/ds/Field.tsx
  - client/components/ds/List.tsx
  - client/components/ds/Menu.tsx
  - client/components/ds/Notice.tsx
  - client/components/ds/PageHeader.tsx
  - client/components/ds/Progress.tsx
  - client/components/ds/Segmented.tsx
  - client/components/ds/Select.tsx
  - client/components/ds/Stat.tsx
  - client/components/ds/StatusBand.tsx
  - client/components/ds/StatusLamp.tsx
  - client/components/ds/Switch.tsx
  - client/components/ds/Tag.tsx
  - client/components/ds/Checkbox.tsx
  - client/app/[locale]/(home)/layout.tsx
  - client/components/dashboard/shell/DashboardShell.tsx
  - client/components/dashboard/billing/ProCheckoutDialog.tsx
  - client/lib/navigation.ts
fingerprint: cb58ecb8a2add915
---

# Web app shared frontend layer

The cross-cutting part of `client/` (Next 16.2.3, React 19.2.4, Tailwind 4, TypeScript strict): build and runtime config, the auth-cookie gate, the root layout, the design tokens, the UI kit, the provider tree, the shared hooks, and the two ways the app talks to the Laravel API. Feature behaviour lives in the feature docs ([auth](auth.md), [station lifecycle](station-lifecycle.md), [broadcasting web studio](broadcasting-web-studio.md), [public player and embed](public-player-and-embed.md), [realtime events](realtime-events.md), [listener analytics](listener-analytics.md), [notifications and email](notifications-and-email.md), [station management dashboard](station-management-dashboard.md), [marketing site](marketing-site-help-blog.md)). This doc says how the shared pieces behave and which of them lie about themselves.

The one thing people get wrong: **the browser never holds a readable auth token.** The API sets `token` as an HttpOnly cookie, so the axios interceptor's `getCookie("token")` returns null and the `Authorization` header is only added for legacy non-HttpOnly sessions. Real browser requests authenticate because `withCredentials: true` sends the cookie and the API's `UseAuthTokenCookie` middleware turns it into a bearer header (only when the request has no bearer already; with duplicate `token` cookies it uses the last one and emits an expiring Set-Cookie for the legacy host-only copy). CORS: `api/config/cors.php` allows paths `api/*`, `sanctum/csrf-cookie`, `broadcasting/auth`, origins from `CORS_ALLOWED_ORIGINS` (default `http://localhost:5173,http://localhost:3000`), `supports_credentials` true. Server components authenticate a different way: `apiFetch` reads the same cookie through `next/headers` and sets the header itself. The second thing people get wrong: **there is no light mode and no theme switch**, whatever the `:root` tokens and `next-themes` in `package.json` suggest.

## Tooling and scripts

| Item | Value | Source |
|---|---|---|
| Scripts | `dev` (`next dev`), `build`, `start`, `lint` (`eslint`), `analyze` (`ANALYZE=true next build`), `test:e2e`, `test:e2e:ui`, `test:visual`, `test:help-shots` (Playwright; the last two set `E2E_CAPTURE=1`), `test` / `test:watch` (Vitest) | `package.json` |
| Runtime deps of note | `@sentry/nextjs`, `axios`, `hls.js`, `laravel-echo` + `pusher-js`, `radix-ui` (single umbrella package), `sonner`, `next-themes`, `class-variance-authority`, `tailwind-merge`, `clsx`, `@dnd-kit/*`, `music-metadata`, `qrcode.react`, `lucide-react`, `@tabler/icons-react`, `tw-animate-css` | `package.json` |
| Dev deps | `@next/bundle-analyzer`, `@playwright/test`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `shadcn`, `eslint` 9 + `eslint-config-next` 16.2.3, `vitest` 4 + `jsdom` + `@testing-library/{react,user-event,jest-dom}` | `package.json` |
| TypeScript | `strict`, `moduleResolution: bundler`, `noEmit`, target ES2017, path alias `@/*` -> `./*` | `tsconfig.json` |
| ESLint | flat config: `core-web-vitals` + `typescript` presets, plus `dashboardGuardrails` on `app/dashboard`, `components/{dashboard,ds,studio}` (no arbitrary design values, no default radius/palette steps, no HTML entities in JSX text, no `components/ui` import except skeleton/sidebar/slider/scroll-area/avatar; details in [Dev environment and testing](dev-environment-and-testing.md)); ignores `.next`, `out`, `build`, `next-env.d.ts`, `public/**` | `eslint.config.mjs` |
| PostCSS | one plugin, `@tailwindcss/postcss`. No `tailwind.config` file: Tailwind 4, all tokens are in CSS (`components.json` has `"config": ""`) | `postcss.config.mjs` |
| shadcn | style `radix-mira`, base colour neutral, CSS variables, icon library `lucide`, RSC on, aliases `@/components`, `@/components/ui`, `@/lib/utils`, `@/hooks` | `components.json` |
| Agent rule | `client/AGENTS.md` (via `CLAUDE.md`) says this Next has breaking changes and to read `node_modules/next/dist/docs/` first | `client/CLAUDE.md` |

`proxy.ts` (not `middleware.ts`) is Next 16's renamed middleware file convention; it exports `proxy()` and a `config.matcher`.

## next.config.ts

- `turbopack.root = __dirname`, so a stray `package-lock.json` in a parent directory (home dir) cannot become the workspace root.
- `output: "standalone"`, `compress: true`.
- `allowedDevOrigins`: `10.*.*.*`, `192.168.*.*`, sixteen explicit `172.16..31.*.*` entries (the matcher only treats a whole dot segment as a wildcard, so `172.1*` matches nothing) and `*.local`. Dev only. Without it a phone or tablet on the LAN gets SSR HTML but 403s every client chunk, so every button is dead.
- `images`: formats avif + webp. `unoptimized` and `dangerouslyAllowLocalIP` are both `NODE_ENV === "development"`. `remotePatterns`: `https://<host of NEXT_PUBLIC_API_URL, fallback api.gocast.fm>/storage/**`, `https://lh3.googleusercontent.com/**` (Google avatars), `http://localhost:8000/storage/**`. The API host is evaluated at config load time, so it is baked at build.
- `rewrites()`: only in development, `/stream-proxy/:path*` -> `INTERNAL_ICECAST_URL` (default `http://127.0.0.1:8888`). In production it returns `[]`.
- `redirects()`: `/discover` -> `/` (307, temporary; the `app/discover` files are kept), `/roadmap` -> `/` (308, permanent, page deleted).
- `headers()`: every path except `/embed/...` gets `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`. The source regex is `/((?!embed/).*)`. `/embed/:path*` gets only nosniff + referrer policy and deliberately no frame header and no `frame-ancestors`. There is no CSP anywhere.
- Wrapped as `withSentryConfig(withBundleAnalyzer(nextConfig), {...})`: org `gocast`, project `javascript-nextjs`, `silent: !process.env.CI`, `widenClientFileUpload`, `tunnelRoute: "/monitoring"` (browser reports go through a Next rewrite), and under `webpack:` `automaticVercelMonitors: true` and `treeshake.removeDebugLogging`. `infra/native/deploy-native.sh` `build_client()` passes `SENTRY_AUTH_TOKEN` (default empty) and `NEXT_PUBLIC_SENTRY_DSN` into `npm run build`; source-map upload itself is Sentry plugin behaviour, not readable here.

## Route protection: proxy.ts

`proxy(request)` runs on every path the matcher accepts: `/((?!api|embed|_next/static|_next/image|.*\.png$|.*\.svg$).*)`. Note the exclusions are prefix matches with no segment boundary (`/apiary`, `/embedding` are also skipped), and `/monitoring`, `/hls-proxy`, `/stream-proxy` are matched but harmless.

It reads two cookies: `token` (presence only) and `user` (URL-decoded JSON, must have a truthy `email_verified_at`; a parse failure counts as unverified).

| Path prefix | Condition | Result |
|---|---|---|
| `/auth/login`, `/auth/register` | token present and user verified, and no `?expired=1` | redirect to `/dashboard/stations` |
| `/dashboard` | no token, or user cookie missing/unverified | redirect to `/auth/login` |
| anything else | | `NextResponse.next()` |

This is a UX gate, not security: it trusts a client-writable `user` cookie and only checks the token exists, not that it is valid. The real gates are the API (Sanctum) and the dashboard layout (below). Other `/auth/*` routes (callback, verify, reset) are never redirected away. `?expired=1` is how a dashboard page whose API call came back 401 sends the user here (`redirectIfSessionExpired`): the cookies are still present but the session is gone, so bouncing back to the dashboard would loop.

## Root layout (app/layout.tsx)

- Server component. Fonts (all `next/font/google`): `body` is **Onest** (`--font-body`), `display` is Bricolage Grotesque (`--font-display-face`, loaded with the `opsz` axis so headings use its optical sizes), `mono` is JetBrains Mono (`--font-mono-face`, `preload: false`); IBM Plex Mono 400–700 (`--font-plex-mono`) and IBM Plex Sans Arabic (`--font-plex-arabic`, unicode-range limited), both `preload: false`, are the dashboard's mono and Arabic fallback. `globals.css` maps them to Tailwind `--font-sans`, `--font-display`, `--font-heading`, `--font-mono`; inside the design-system scope (`data-surface="dashboard"` or `"marketing"`, below), `app/dashboard.css` re-points `--font-body` at Bricolage (+ Plex Arabic) and `--font-mono-face` at Plex Mono. Only pages outside the scope (the player page, the embed, the root 404 and error pages) still render in Onest and JetBrains Mono.
- `<html lang="en" class="dark h-full antialiased font-sans ...font variables">`. The `dark` class is hardcoded. `<body class="min-h-full flex flex-col">` renders `{children}` and one `<Toaster />` whose bottom offsets read `var(--toast-offset-bottom, 24px)` (`16px` on mobile); `app/dashboard.css` sets that variable below 64 rem when a `[data-slot="tab-bar"]` is present (none is rendered now: the dashboard's `TabBar` is unmounted) and while the live studio sets `html[data-studio-live]` (above its bottom row, and above the talk button below 48 rem).
- Metadata: `metadataBase` from `env.appUrl` (undefined if unset), title default "GoCast — Start an Internet Radio Station in Your Browser" with template `%s — GoCast`, OG and Twitter cards using `DEFAULT_OG_IMAGE` (`/og-image.jpg`, 1731x909), `@gocastfm`. No `alternates` on purpose (a root canonical of `/` marked every inheriting page a duplicate of the homepage). Viewport: `themeColor #8b5cf6`, `colorScheme: "dark"`.
- **Production-only** (`NODE_ENV === "production"`), all `afterInteractive`: Umami (`cloud.umami.is`, website id in source), Google Analytics gtag (`G-44FJYHJWQR`), Microsoft Clarity (`clarity.ms`, project id in source), and an Organization + WebSite + SoftwareApplication JSON-LD block in `<body>` (with `<` escaped to `<`). All four load for every route including `/dashboard`. No consent banner exists in the code.
- Not present in the root layout: no theme provider, no `TooltipProvider`, no auth or query providers. Providers exist only under `/dashboard`.
- Static route handlers: `manifest.ts` (standalone PWA, `portrait-primary`, categories music/entertainment, `#08080d` background, `#8b5cf6` theme, `icon.svg` + `apple-icon.png`), `robots.ts` (allow `/`; disallow `/dashboard/`, `/api/`, `/monitoring`, `/hls-proxy/`, `/stream-proxy/`; `/auth/` and `/embed/` deliberately not disallowed so their noindex can be seen; sitemaps `/sitemap.xml` and `/station/sitemap.xml`).

## Error and not-found surfaces

| File | Kind | Behaviour |
|---|---|---|
| `app/not-found.tsx` | server | Logo, decorative 404, real `<h1>` "Page not found", link home. Metadata `robots: noindex, follow`. |
| `app/dashboard/settings/layout.tsx` | server | Pass-through that only sets the tab title "Account" (its page is a client component). |
| `app/error.tsx` | client boundary | Card with `error.message` (or a generic line) and a "Try again" button that calls `reset()`. Shows the raw message to the visitor. Does not report to Sentry itself. |
| `app/global-error.tsx` | client | Calls `Sentry.captureException` in an effect and renders Next's stock `NextError` with `statusCode={0}` inside its own `<html>`. |
| `app/dashboard/error.tsx` | client, inside the dashboard layout | Heading "This page didn't load". Reads `useBroadcast()`: if `live` or `reconnecting` it says the broadcast is still on air and links back to `/dashboard/stations/{stationSlug}/studio`; otherwise links to `/dashboard`. Uses `unstable_retry` (Next 16), because `reset()` does not refetch. Raw message and `digest` only inside a "Details for support" `<details>`. `console.error` only, no Sentry call of its own. |
| `loading.tsx` | | Exist for `broadcasts`, and for the station `(overview)`, `audience`, `jingles`, `library`, `playlists`, `schedule`, `settings` pages, plus `discover`. |

## Design tokens and theming (app/globals.css)

- Imports `tailwindcss`, `tw-animate-css`, `shadcn/tailwind.css`, `./dashboard.css`, plugin `@tailwindcss/typography`. `@custom-variant dark (&:is(.dark *))`. (The round-1 `ds:` variant is gone.)
- **Design-system scope** (`app/dashboard.css`): every brand and state colour in `globals.css` reads a `--ds-*` variable first with the old violet value as fallback; the block `.dark:has([data-surface="dashboard"], [data-surface="marketing"])` sets the `--ds-*` values. `data-surface="dashboard"` is on the dashboard's `SidebarProvider`; `data-surface="marketing"` on `app/[locale]/(home)/layout.tsx`, `app/[locale]/(marketing)/layout.tsx` and `app/auth/layout.tsx`. The block (the warm GoCast Design System palette), remaps the shadcn neutrals, sets `--radius: 0.75rem`, the fonts above, `scroll-padding-top: var(--chrome-h)` and scoped toast styles. It also declares the design-system tokens (`@theme`): type scale `text-hero/page/display/title-lg/title/title-sm/heading/lead/body/body-sm/caption/micro/meter-sm/meter/meter-lg/meter-xl`, radii `rounded-hero/card/panel/well/button-xl/button/control/item/chip/segment/tag/swatch`, `shadow-panel`, `max-w-page`, `px-gutter`, surfaces `bg-surface-inset/raised/control/strong`, `border-line/line-strong`, `bg-error` (#FF8177, permanent deletes only), and utilities `eyebrow`, `eyebrow-sm`, `border-stroke` (1.5px), `grille`/`grille-live` (the talk pad), `code-spaced`, `.surface-live`. `lib/utils.ts` registers all of these with `extendTailwindMerge` so `cn()` doesn't drop them.
- **Two token sets, one in use.** `:root` holds an oklch light palette (`color-scheme: light`); `.dark` holds the real palette: background `#08080d`, card `#101018`, popover `#13131d`, primary `#7f4ff0` (deliberately darker than brand violet `#8b5cf6` for AA with white text), ring `#c4b5fd`, border `rgb(255 255 255 / 9%)`, input 13%, sidebar `#0b0b12`. Because `<html>` always has `class="dark"` and nothing removes it, the light set is dead in practice. A stray `html, body, #root { background: #08080d }` rule also hardcodes the ground.
- `next-themes` is imported in exactly one place, `components/ui/sonner.tsx` (`useTheme()`), and there is no `ThemeProvider`. With no provider `theme` is undefined and falls to `"system"`, so Sonner follows the OS light/dark preference while the page is always dark; the toast surface is forced onto the popover tokens via `--normal-bg`, `--normal-text`, `--normal-border`, so it mostly looks right.
- Brand and state tokens (`@theme inline`): `violet-full #8b5cf6`, `violet-muted #a78bfa`, `violet #c4b5fd`, `violet-subtle #1f1145`, `emerald-live`, `text-primary/secondary/muted/faint`, `border-subtle`, `dark #08080d`, `panel #101018`. State vocabulary, one meaning each: `live` (emerald, a human is broadcasting), `on-air` (violet, AutoDJ), `mic` (sky), `fault` (= `--destructive`, red, reserved for faults), `pro` (amber), with `-text` variants for `live`, `mic`, `fault`, `pro`. Radius scale is derived from `--radius: 0.625rem`.
- `globals.css` also sets `min-height: 100svh` on the body (100vh as fallback), `.dot-ripple` (the Go live button's dot, still when disabled or under reduced motion) and, on coarse pointers, zeroes the padding/margin Radix's scroll lock adds to `body[data-scroll-locked]` (some Android Chrome setups got a 30–40 px pad that pushed full-width sheets off screen).
- Utilities: `.lamp-settle`, `.signoff-rise`, `--animate-indeterminate` (the encoder panel's unknown-length wait), `--ease-out-expo`, view-transition duration 260ms for queue-row moves (root transition disabled), all motion removed under `prefers-reduced-motion`.
- `.sheet` and `.sheet-rules`: inside `.sheet` a `[data-slot="card"]` loses its fill, ring, radius and padding (unlayered CSS on purpose, to beat the Card utilities); `.sheet-rules > card:not(:first-child)` gets a 7% white hairline top border. Dialogs portal out, so their cards keep chrome.
- Font tokens are described under Root layout.

## UI kit (components/ui) — the marketing kit

shadcn "radix-mira" wrappers over the single `radix-ui` package, edited locally. All carry `data-slot` attributes that CSS such as `.sheet` targets. Used by the marketing site, auth pages and player; the dashboard uses `components/ds` instead. `button`, `card`, `dialog`, `sheet`, `badge`, `input`, `textarea` and `select` were restored to their pre-`f6a201c` versions in R6.2 (no dashboard overrides, no `--btn-h`-style variables).

| File | Exports | Notes |
|---|---|---|
| `button.tsx` | `Button`, `buttonVariants` | variants `default`, `outline`, `secondary`, `ghost`, `destructive` (tinted, not solid red), `link` (violet-muted); sizes `default` h-9, `xs` h-6, `sm` h-8, `lg` h-10, `icon`, `icon-xs`, `icon-sm`, `icon-lg`. `asChild` via Slot. |
| `badge.tsx` | `Badge`, `badgeVariants` | variants `default`, `secondary`, `destructive`, `outline`, `ghost`, `link`, and custom `pro` (amber plan tag, uppercase). |
| `card.tsx` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter` | `size` default/sm. Neutralised inside `.sheet`. |
| `dialog.tsx` | `Dialog` + Trigger, Portal, Close, Overlay, Content, Header, Footer, Title, Description | Overlay `bg-black/80`; content centred in the space above a phone keyboard and capped at `100dvh - 2rem - --kb` (`useKeyboardInset` from `ds/Dialog`), scrolls; `showCloseButton` prop. |
| `sheet.tsx` | `Sheet` + parts | `side` top/right/bottom/left; used for the dashboard's phone sidebar drawer (via `sidebar.tsx`). |
| `sidebar.tsx` | `SidebarProvider`, `Sidebar`, `SidebarInset`, `SidebarTrigger`, header/footer/content/group/menu parts, `useSidebar` | Dashboard-only in practice: width 15.5rem (18rem mobile), toggle shortcut Ctrl/Cmd+B, a drawer (`Sheet`) below **1024 px** (`useIsMobile(1024)` and `lg:` classes). See the `sidebar_state` trap. |
| `select.tsx` | `Select<T>`, `SelectOption<T>` | A hand-built listbox. Nothing imports it now (the dashboard uses `ds/Select`). |
| `slider.tsx` | `Slider` | Radix slider; `aria-label` goes on the thumb (the element with `role="slider"`). Used by the studio monitor volume and the player/embed volume controls. |
| `tooltip.tsx` | `Tooltip`, `TooltipTrigger`, `TooltipContent`, `TooltipProvider` | provider default `delayDuration` 0; only `PlayerView` mounts a provider. |
| `sonner.tsx` | `Toaster` | see theming above; lucide icons per level; toast class `cn-toast`. |
| `switch.tsx` | `Switch` | still carries round 1's look (40×24, live red when on, dark-ink knob); used by marketing/auth only now (the dashboard uses `ds/Switch`). |
| `input.tsx`, `textarea.tsx`, `label.tsx`, `separator.tsx`, `skeleton.tsx` (`motion-reduce:animate-none`), `avatar.tsx`, `popover.tsx`, `empty.tsx`, `scroll-area.tsx` | | thin wrappers. |
| `dropdown-menu.tsx`, `field.tsx` (`Field*`, `FieldError` dedupes messages), `breadcrumb.tsx`, `navigation-menu.tsx` | | stock shadcn-style wrappers, only skimmed for this doc. |

`ui/use-confirm.tsx` is gone; confirmations are `ds/ConfirmDialog`.

## Dashboard kit (components/ds)

The GoCast Design System's components, built on the `app/dashboard.css` tokens. Dashboard code must use these (lint-enforced). Gallery: `/dashboard/design-system` (404 in production).

| File | Exports | Notes |
|---|---|---|
| `Button.tsx` | `Button` | variants `primary` (off-white, dark ink), `ghost` (1.5px outline), `subtle`, `quiet`, `live` (red, going/being live only), `onair` / `onair-soft` (violet, AutoDJ), `pro` (amber), `stop` (error-red outline, taking the station off air), `danger` (error red, permanent deletes), `danger-quiet`, `ink`; sizes `sm/md/lg/xl/icon-sm/icon`; `dot` (a coloured lamp before the label; the `live` dot ripples), `full`, `asChild`. |
| `Dialog.tsx` | same part names as `ui/dialog` | Centred panel on a 60% scrim; **a bottom sheet with a grabber below 640 px**. The × (`showCloseButton`, default on) shows on phones too. `swipeToClose` (defaults to `showCloseButton`): below 640 px a pull down from the grabber strip drags the sheet and closes it past `SWIPE_CLOSE_PX` (120 px, or a third of the sheet if shorter) or on a flick (≥ 0.5 px/ms over ≥ 24 px), else it springs back. It closes by clicking a Radix Close (a hidden one when there is no ×), so the owner's `onOpenChange` still applies and a busy confirm refuses. `DialogFooter` stacks on phones and shares the row from `sm`. `useKeyboardInset` publishes the on-screen keyboard's height (from `visualViewport`) as `--kb`, so the sheet sits above it. |
| `ConfirmDialog.tsx` | `ConfirmDialog`, `useConfirm()` | `tone` default or `danger`; `consequences` list; `confirmText` (typed, case-insensitive) gates the confirm, and the typed text is cleared on every open however the last one closed; `busy`; pull-to-close on (`swipeToClose`) though it has no ×; cancel label `keepLabel` ("Keep …"). `useConfirm` returns `[confirm(options) => Promise<boolean>, element]`. |
| `Menu.tsx` | dropdown and popover parts | the floating surface shared with `Select`. |
| `Card.tsx` | `Card` (tones card/raised/inset/outline/onair/live/warn/pro; sizes md/sm/none), `CardHeader`, `CardLink` | |
| `Field.tsx` | `TextField`, `TextAreaField`, `PasswordField` (Show/Hide), bare `Input` | label inside the box; error edge + message wired with `aria-describedby`. |
| `Select.tsx`, `Segmented.tsx`, `Switch.tsx` (+ `SwitchRow`), `DayToggle.tsx` (tones live/onair/neutral, `stretch`), `ChoiceCards.tsx` (`eyebrow` toggles the "Tap to choose" line), `Checkbox.tsx` (`CheckboxRow`: a native checkbox drawn as the kit's control, the row is the label, optional `error`; the register Terms consent and the Embed dialog) | form controls | Radix underneath, except `CheckboxRow`. |
| `Stat.tsx` (`Stat`, `StatTile` with `good` and `compact`, a smaller value on phones), `Progress.tsx` (`SegmentBar`, `ProgressBar`), `List.tsx` (`List`, `ListRow`, `ActionRow`), `Tag.tsx` (`Tag`, `ProTag`), `Disclosure.tsx` (row/card; the chevron follows its own trigger), `PageHeader.tsx`, `CopyField.tsx`, `Notice.tsx`, `StatusLamp.tsx`, `StatusBand.tsx` | display | `CopyField` copies through `lib/clipboard.ts` `copyText` (Clipboard API, then a hidden-textarea `execCommand("copy")` fallback, e.g. plain http on a LAN); if both fail the well becomes a read-only input holding the full value, selected, and the button reads "Copy it yourself". `StatusBand` adds an sr-only `role="alert"` line reading "{label}. {message}" while `tone === "warn"`. |

Tests: `components/ds/ds.test.tsx`, `kit.test.tsx`, `ConfirmDialog.test.tsx`, `Dialog.test.tsx` (pull-to-close).

## Talking to the API

| | Browser (client components) | Server (server components, route handlers) |
|---|---|---|
| Module | `lib/axios.ts` default export `api` | `lib/api-server.ts` `apiFetch<T>(path, options?)` |
| Base URL | `env.apiUrl` (see env; in development the browser swaps its host for `window.location.hostname`) | `INTERNAL_API_URL ?? NEXT_PUBLIC_API_URL` (read at import) |
| Auth | `withCredentials: true` (cookie); request interceptor adds `Authorization: Bearer <token>` only if a JS-readable `token` cookie exists (legacy) | reads `token` via `cookies()` and sets `Authorization` |
| Cache | n/a | `cache: "no-store"`, always |
| Timeout | none set on axios | `AbortSignal.timeout(10_000)` unless the caller passes a signal |
| Errors | rejects with axios error | `ApiFetchError(status, path, body)` on non-2xx (dashboard pages pass it to `redirectIfSessionExpired(err)`, which sends a 401 to `/auth/login?expired=1`; kept out of `apiFetch` itself because the public station page shares it) (message includes first 200 chars of body); `ApiTimeoutError(path, 10000)` on timeout/abort (a plain Error, because a raw `DOMException` crashes React's RSC error transport) |
| Headers | JSON + `Accept: application/json` | same, plus caller's overrides |

`api` response interceptor, browser only: a **401** on any URL not containing `/login` or `/register` calls `clearAuth()` and navigates in-app to `/auth/login?expired=1` via `lib/navigation.ts` (`RouterBridge`, mounted in the root layout, registers the App Router's `replace`; without it the fallback is still `window.location.href`). The module flag `expiredRedirectInFlight` is reset 2 s later, since the page no longer reloads. This was a hard reload before, which analytics counted as a new self-referred session. A **403 with `data.code === "email_unverified"`** shows the toast "Verify your email to continue." and still rejects. Callers still see the rejection in both cases.

**Public, unauthenticated reads** (station pages, homepage rail, sitemap, embed) use plain `fetch` with `publicApiHeaders()` (`lib/public-api.ts`): `Accept` plus `X-Render-Key: $RENDER_API_KEY` when set, which lifts the API's 60/min per-IP limit for the Next server. Users: `app/station/[slug]/getStation.ts`, `app/embed/[slug]/page.tsx`, `app/station/sitemap.ts`, `components/homepage/heroSection/HeroSection.tsx` (the featured rail `LiveNow.tsx` was removed from the homepage on 2026-10-07). `getStation` returns null only on 404 (real 404 for search engines), throws on anything else, caches with `next: { revalidate: 60 }` in production (`no-store`, 2 attempts, 3s timeout in dev because of stale keep-alive sockets).

Client-side public calls (`usePublicStationStats`, `useListenerSession`) use bare `fetch` against `${env.apiUrl}/public/...` with no credentials.

`lib/station-server.ts` `getMyStation()` (React `cache`, one server render): `GET /stations`, sorts by `created_at`, returns the **oldest** or null. "A user has one station" is enforced here, not by the API, which still returns a collection.

`lib/session.ts` `getSession()`: requires **both** `token` and a parseable `user` cookie, else null (a malformed cookie must not throw in the marketing layout). `isAuthenticated()` wraps it. `actions/auth.ts` is **not** a server action file (no `"use server"`; it is client helpers): `saveAuth(_token, user)` ignores the token and writes the `user` cookie with `plan` stripped; `getToken`, `getUser` (unguarded `JSON.parse`), `clearAuth` (removes `token` and `user`, which cannot remove an HttpOnly token; real logout is `POST /logout`). `lib/cookies.ts`: `setCookie(name, value, days = 7)` adds `path=/; SameSite=Lax` and `Secure` when the page was loaded over https (evaluated once at module load).

## Environment variables

`lib/env.ts` exposes getters; each `process.env.NEXT_PUBLIC_*` is a literal access so the bundler can inline it.

| Variable | Scope | Used by | Notes |
|---|---|---|---|
| `NEXT_PUBLIC_API_URL` | build (inlined) | `env.apiUrl`, `api-server.ts` fallback, `next.config.ts` image host | Laravel base including `/api`. Server side prefers `INTERNAL_API_URL`. In development, in the browser, `env.apiUrl` keeps the port and path but uses the page's own hostname, so localhost and a LAN device both reach the API and the login cookie lands on the host the page is on. |
| `INTERNAL_API_URL` | server | `env.apiUrl` (only when `window` is undefined), `api-server.ts` | Container-network URL. Not in `.env.example`. |
| `NEXT_PUBLIC_APP_URL` | build | `env.appUrl`: metadataBase, JSON-LD, robots, embed URLs, notification link origin fallback | Empty gives `undefined/#organization` ids in JSON-LD. |
| `NEXT_PUBLIC_ICECAST_URL` | build | `env.icecastUrl`: Icecast fallback URL in `PlayerView`, `EmbedPlayer`, `HeroStationPlayer` | `.env.example` default `http://localhost:8888` (Icecast direct, not the `/stream-proxy` rewrite); `deploy-native.sh` sets `https://${ICECAST_HOST}`. Callers append `station.icecast_mount`. |
| `INTERNAL_ICECAST_URL` | server, dev | `next.config.ts` rewrite | default `http://127.0.0.1:8888`. |
| `RENDER_API_KEY` | server | `publicApiHeaders()` | must equal the API's value. Optional locally. |
| `NEXT_PUBLIC_PUSHER_KEY` | build | `env.broadcastKey` | **Client kill switch**: empty -> `getEcho()` returns null, no socket, everything polls. |
| `NEXT_PUBLIC_PUSHER_HOST` / `_PORT` | build | Echo `wsHost`; port defaults 443 | Ably's Pusher-protocol host. |
| `NEXT_PUBLIC_BROADCAST_AUTH_URL` | build | Echo private-channel auth endpoint | a sibling of `/api`, so its own variable. |
| `NEXT_PUBLIC_SENTRY_DSN` | build | all three Sentry inits | Sentry only initialises when `NODE_ENV === "production"` **and** the DSN is set. |
| `LIQUIDSOAP_HLS_DIR` | server, dev | `app/hls-proxy` | default `/var/gocast/hls`. |
| `ANALYZE`, `CI` | build | bundle analyzer, Sentry `silent`, Playwright | |
| `E2E_BASE_URL`, `E2E_API_URL` | test | `playwright.config.ts` | default `localhost:3000` / `localhost:8000`. |
| `E2E_CAPTURE` | test | `playwright.config.ts` | unset: `grepInvert` drops `@screenshots` and `@visual` specs from a run; set by `test:visual` and `test:help-shots`. |
| `NODE_ENV` | | many dev-only branches (below) | |

`NEXT_PUBLIC_*` values are frozen at build; `deploy-native.sh` feeds them from `infra/native/env/domains.env` (see [deployment-infra](deployment-infra.md)). The dev-only branches keyed on `NODE_ENV === "development"`: image optimizer off, local-IP images allowed, `/stream-proxy` rewrite, `/hls-proxy` route (404 otherwise), `getStation` retry/no-cache, embed page equivalent.

## Sentry

`instrumentation.ts` loads `sentry.server.config` (nodejs runtime) or `sentry.edge.config` (edge) and exports `onRequestError = Sentry.captureRequestError`. All three inits are gated on production + DSN, `tracesSampleRate 0.2`, `enableLogs`, `sendDefaultPii: false`. The browser init also adds `replayIntegration()` (session sample 0.02, on-error 0.5), `denyUrls: [/^app:\/\//]` and ignores `Java object is gone`, `Object Not Found Matching Id:\d+` (Outlook Safe Links), `/\b\w*browser is not defined/` (XBrowser, swbrowser and kin), and sets `allowUrls: [/\/_next\//]`: only errors thrown from the app's own bundle are kept (Chrome on iOS injects translate/autofill scripts at the page URL; stackless events such as rejected promises are still kept, errors from Next's inline scripts are dropped). Browser reports tunnel through `/monitoring`. `onRouterTransitionStart = Sentry.captureRouterTransitionStart`.

`instrumentation-client.ts` also monkey-patches `Node.prototype.removeChild` and `insertBefore` (guarded by `__translateSafe`, runs in every environment): if the child was moved by browser page translation (Google Translate wraps text in `<font>`), `removeChild` becomes a `console.warn` no-op and `insertBefore` appends instead of throwing `NotFoundError`. Trade-off: translated text can go stale. This is why some components wrap conditional text in keyed spans.

## Providers (dashboard only)

Everything below is mounted by `app/dashboard/layout.tsx`, a server component. It reads `token` and `user` cookies, redirects to `/auth/login` if either is missing or `email_verified_at` is falsy, then in parallel: `apiFetch GET /user` (-> `Account {email, plan}`; a 401 redirects to `/auth/login?expired=1`; any other failure logs and falls back to `{email: cookieEmail, plan: null}`) and `getMyStation()` (-> `CurrentStation`; failure logs and gives null). Metadata is `robots: noindex, nofollow`, title template `%s — GoCast`. Tree, outermost first:

`RealtimeProvider(userId)` > `BroadcastProvider` > `AccountProvider(account)` > `StationProvider(station)` > `ProRequestProvider` > `StationStatusProvider` > `SidebarProvider data-surface="dashboard"` > `AppSidebar`, `DashboardShell` { sticky `TopBar` + `StationBand`, the page body } (the phone `TabBar` is not mounted). Shell detail: [Station management dashboard](station-management-dashboard.md).

| Context | Holds | Hooks | Notes |
|---|---|---|---|
| `RealtimeContext` | `{connected, onStationSignal(handler) => unsubscribe}` | `useRealtime()` (null outside the provider) | One Echo socket per tab, one private channel `user.{id}` listening to `.station.state`. `connected` is true only when the channel is **subscribed** and the socket state is `connected` (a 401 on auth leaves the socket up but `connected` false). Handlers live in a ref'd Set so mounting components never resubscribe. Cleanup uses `echo.leaveChannel("private-user.{id}")`, not `leave()` or `disconnect()`. Signals carry `{slug, event, at}`, never state. The `userId` prop is the `user` cookie's id. |
| `BroadcastContext` | `state` (idle / connecting / ready / live / reconnecting / error), `stationSlug`, `steps`, `error`, `micStream`, `micDisabled`, `engine`, `liveSince`, `getTransportStats()`, `start(stationId, opts)` (runs the checklist and stops at `ready`; resolves `false`, doing nothing, while another start holds the provider), `retry(overrides?)` (the last start's station and options again, for the studio's Try again), `goLive()`, `stop({releaseStation?: true \| "if-started-here"})` | `useBroadcast()` (throws outside), `useBroadcastOptional()` (null outside) | Owns the `BroadcastManager` (`lib/broadcast.ts`). `start` is guarded by `startingRef`, which holds the pending start's own token (double click / StrictMode would otherwise open two sockets and lose the harbor mount); `stop()` clears it, so Go live after Cancel isn't refused while the cancelled checks wind down. A retry after a run that turned the station on carries `startedStationThisRun` into the new manager. `liveSince` is set once on first `live`. First-ever go-live fires a one-time toast via `fireOnce("broadcaster:first-live")`. `beforeunload` prompt while `live` or `reconnecting`. While an engine exists, any `pointerdown` or `keydown` resumes a suspended AudioContext, and tracks the engine drops as unplayable or unreadable (`engine.onTracksDropped`) become a warning toast on whatever page is open. `stop()` also clears the `broadcast:micDisabled:{slug}` localStorage key. `stop({releaseStation:"if-started-here"})` (Cancel) waits for the cancelled run to wind down and releases the station only if that run turned it on and no newer run has started. `stop({releaseStation:true})` (for accounts without AutoDJ; the caller decides) calls `POST /stations/{slug}/stop`, retrying at 0, 400, 800, 1500, 2500 ms only while the API answers 409, because harbor's `live_disconnected` lands after the socket closes. Details in [broadcasting-web-studio](broadcasting-web-studio.md). |
| `AccountContext` | `Account {email, plan: Plan \| null}` | `useAccount`, `usePlan`, `useAutoDjLocked`, `useAudienceLocked` (`analytics_days <= 0`), `useEmbedLocked`, `useEncoderLocked` | Null plan means "don't know", never "free": every `*Locked` hook returns false for a null plan, so an unknown plan renders unlocked. They only drive badges and upsells; the API enforces. Fetched once per layout render, not refreshed client-side. |
| `ProRequestContext` | `{open(), requested}` | `useProRequest()` | Mounts the dashboard's `ProRequestDialog` (ds kit, title "Get Pro", "Tell us about your station and we’ll email you how to pay.", prefilled with account email; rules in `hooks/useAccessRequest.ts`, shared with the marketing `ProAccessDialog`) once. Without a station, `open()` toasts "Create your station first, then tell us about it to request Pro." instead. `requested` is in-memory, resets on reload. Default context value is a no-op, so a consumer outside the provider silently does nothing. |
| `StationContext` | `CurrentStation {slug, name, artwork_url, genre, description, timezone}` | `useCurrentStation()`, `useStationBySlug(slug)` | Identity only, no live state. `useStationBySlug` returns null when the route slug is not the oldest station's slug. |
| `StationStatusContext` | one `useStationStatusPoll` for the account's station | `useSharedStationStatus(slug)` (via `useStationStatus`) | Every `useStationStatus(slug)` for that station without its own `intervalMs` shares this poll, so the band, sidebar lamp, hero and library cost one request. Passthrough without a station. Also provides `showEnding`: when this tab's broadcast leaves `live`/`reconnecting`, it re-reads at once and every 1.5 s (`AFTER_SHOW_REREAD_MS`) until a status shows `broadcaster !== true` and `source !== "live"`, or 15 s pass (`AFTER_SHOW_SETTLE_MAX_MS`); meanwhile `showEnding` is true and a `browser` `live_source` in the status is masked out, so the band says SHOW ENDED instead of "live from another browser". |

`useSidebar()` (in `ui/sidebar.tsx`) is the sidebar's own context; `TopBar` uses it to open the drawer (and the unmounted `TabBar` would).

## Hooks

All are client-only. "Visible" means `document.hidden` is false.

| Hook | Inputs | Timing and cleanup |
|---|---|---|
| `useStationStatus(slug, enabled = true, intervalMs?)` -> `{status, loading, refresh, showEnding}` | slug; optional fixed cadence override | Returns the shared poll (`StationStatusContext`) when `slug` is the dashboard's station and no `intervalMs` is passed; otherwise runs its own `useStationStatusPoll` (and `showEnding` is false). The poll (`hooks/useStationStatusPoll.ts`) reads `GET /stations/{slug}/status` via axios. Pacing (`intervalFor`): no status yet 2s; `starting` 2s (even with push); `offline` 30s; `reachable` and (`source === "live"` with `broadcaster === false`, or `broadcaster === true` with `source !== "live"`) (handover windows) 2s; otherwise ceiling 10s (30s when the socket is `connected`), shortened to `remaining*1000 + 750ms` with a 3s floor when a track length is known. Failures back off `2s * 2^(n-1)` capped at 30s, reset on success. Hidden tab: no reads, loop keeps ticking, but the pace is computed from the `status` captured when the effect last (re)ran, so it can be the 2s no-status pace until a visibility restore; visibility restore restarts the loop with an immediate read. Realtime signals for this slug (dropped if `at` is strictly older than the last seen) restart the loop after a 120ms coalesce, not when hidden. A `generation` counter retires in-flight ticks so restarts never leave orphan loops. `intervalMs` override is ignored while push is connected. Cleanup clears timers and listeners and unsubscribes. |
| `useTrackProgress(status)` -> `() => {elapsed, duration} \| null` | status | No state: anchors a local clock from `elapsed`/`remaining`; re-anchors on a new track (JSON of title+artist), first reading, or drift over 2.5s; null when `remaining` is null or negative (live, silence). The caller reads it per animation frame. Clamps at duration, never wraps. |
| `usePublicStationFeed(slug, onUpdate, {enabled, pauseWhenHidden})` and `usePublicStationStats(slug, opts)` -> stats or null | | Module-level registry: one feed, one 10s `setInterval` and one in-flight request per slug per tab, shared by all subscribers; late subscribers get the held value at once. Reads `GET {apiUrl}/public/stations/{slug}/listeners` with plain fetch, silently ignoring failures and non-2xx. Normalises to `{count, is_live, is_on_air, now_playing{title,artist}}` (blank strings become null). Pauses when hidden unless some subscriber passes `pauseWhenHidden: false`; on becoming visible it re-reads only if the held value is 10s or older. A feed is deleted when its last subscriber leaves. |
| `useListenerCount(slug, enabled)` -> number \| null | | Thin wrapper over `usePublicStationStats`. |
| `useBroadcastStats(slug, isLive)` -> `{elapsed, listeners, peak, history, startedAt}` | | Session data in a module `Map` keyed `slug:liveSince` so it survives the studio unmounting. `elapsed` derived from `liveSince` every 1s. Subscribes to the public feed with `pauseWhenHidden: false` (the only such caller). History keeps 24 samples, one per read, samples closer than 5s to the last are ignored. Fires listener-milestone toasts once per threshold per show (`LISTENER_MILESTONES` in `lib/milestones.ts`). Also exports `getSessionPeak(slug, liveSince)` for the end-of-show summary. |
| `useListenerSession(slug, playing, transport)` | `transport` `"hls"`/`"icecast"`/null | Only acts when there is a slug, `playing`, and transport is resolved. `POST /public/stations/{slug}/listen {transport}` -> token and `beat_every` (fallback 15s); beats `POST /public/listen/{token}/beat` on that interval (`keepalive`); on `pagehide` and on cleanup sends `navigator.sendBeacon(.../end)` (or a fetch fallback). All failures silent. Semantics in [listener analytics](listener-analytics.md). |
| `useStreamPlayback({hlsUrl, icecastUrl})` -> `{audioRef, playing, loading, transport, inband, toggle, stop}` | | Drives one `<audio>` through hls.js -> native HLS -> Icecast. hls.js is dynamically imported on first play. Config: `backBufferLength 30`, `liveSyncDurationCount 2`, deferring `pLoader`. Fatal network errors use `createNetworkRecovery` (up to 5 retries, `1s * 2^attempt`, resets on each loaded level, then Icecast); fatal media errors `recoverMediaError()`; anything else falls to Icecast. `playing` comes from element events, not from the call to `play()`. Reads ID3 (`TIT2`, `TPE1`, `StreamTitle`) from a `metadata` text track. Cleanup destroys hls. Also exports `parseStreamTitle` ("Artist - Title" split; placeholder values such as `unknown`, `n/a`, `-` become null). Used only by `EmbedPlayer`; `PlayerView` and `HeroStationPlayer` each carry their own copy of the ladder (both import `createNetworkRecovery` directly), so a fix to one does not reach the others. |
| `useNotifications()` | | Badge: `GET /notifications/unread-count` every 60s while visible; stops when hidden and, on return, refetches only if the last attempt is 60s old. Feed: `GET /notifications` re-fetched from the head on every panel open (`loadFeed`), cursor paging via `loadMore` (full next-link query is replayed), sequence counters (`feedSeq`, `mutationSeq`) discard overtaken responses. Mutations (`markRead` -> `POST /notifications/{id}/read`, `markAllRead` -> `POST /notifications/read-all`, `remove` -> `DELETE /notifications/{id}`) are optimistic with rollback and a badge resync. Not connected to Echo. |
| `useSignOut()` -> `{signOut(redirectTo = "/", {confirmed?}), signingOut, isBroadcasting}` | | Module-level pending flag shared across all buttons. If broadcasting (`live`/`reconnecting`/`connecting`) and not `confirmed`, falls back to `window.confirm` (the sidebar asks with its own dialog and passes `confirmed`). Then `POST /logout` (errors ignored), `clearAuth()`, toast "Signed out", `router.push`, `router.refresh`. |
| `useDocumentTitle(title \| null)` | | Sets `document.title` while mounted; on cleanup restores the previous title only if the document still shows its own title (Next sets the next page's title before the cleanup runs, and restoring over it left the overview reading "Studio — GoCast"). Null sets nothing. |
| `useMounted()` | | `useSyncExternalStore` returning false on server and first hydration render, true after. |
| `useIsMobile(breakpoint = 768)` | | `matchMedia(max-width: breakpoint-1)`; false on the server and first render. The sidebar passes 1024. |
| `useStationPower(slug)` | | `start`/`stop`/`cutOff` for the station (`POST .../start`, `.../stop`, `{force:true}`) with toasts ("Your station is starting up", since a start is only accepted; "Station is off air") and a `pending` flag shared per slug across every caller (a module map read through `useSyncExternalStore`, so the band's and the hero's Start AutoDJ can't both send a start); `start()` resolves true when accepted; a stop refused with `station_is_live_external` is surfaced for the caller's "Cut off this broadcast?" dialog. |
| `useCountUp(value)` | | tweens a number up for the hero's listener count; null passes through. |
| `useAccessRequest({plan, onSubmitted})`, `useEmailVerification({open, onCancel})` | | The Pro/Custom request form and the 6-digit email-code flow, each shared by a marketing-kit dialog and a ds-kit dialog. See [Accounts, plans, invites](accounts-plans-invites.md) and [Auth](auth.md). |
| `useMicPreview`, `usePreflightQueue`, `useTrackPreview` | | Go-live mic check, the go-live running order, and library previews; [Web studio](broadcasting-web-studio.md), [Library and playlists](library-and-playlists.md). |

## Interfaces (client/interfaces)

Hand-written mirrors of API payloads; nothing generates or validates them, so drift is silent.

| File | Contents |
|---|---|
| `User.ts` | `User`: `id`, `name`, `email`, `avatar_url`, optional `google_id`, `has_password`, `stripe_customer_id`, `email_verified_at`, and optional `plan` (present on `GET /user`, stripped from the cookie). |
| `Plan.ts` | `Plan {slug, name, autodj_enabled, analytics_days, max_listeners, embed_enabled, encoder_enabled, watermarked, expires_at}`; constants `PRO_PRICE_USD = 20`, `PRO_PRICE_YEAR_USD = 160`, `PRO_FEATURES` (eight lines shared by the pricing card and the dashboard upsell) and `PRO_AVAILABLE = false` (Pro is by request, paid by email). |
| `Station.ts` | `Station` (public and owner shapes in one type: `schedules?`, `autodj_slots?`, `programme?`, `encoder?`, `stats?`, `indexable?` are optional depending on endpoint), `StationSchedule`, `SocialLink`, `StationEncoder`, `AutodjSlot`, `Programme`. Coarse `state` is `offline | on_air | live` (no `starting`). `jingle_mode` includes `times` with `jingle_times`; `AutodjSlot.start_mode` is `soft | hard`. |
| `StationStatus.ts` | `StationStatus`: `state` `offline/starting/on_air/live/degraded`, `desired_state`, `reachable`, `ready`, `icecast_connected`, `source`, `broadcaster`, `live_source`, `now_playing`, `elapsed`, `remaining`, `playlist_length`, `playlist` (`{id, name, scheduled}`, absent from older APIs), `up_next`. |
| `StreamSession.ts`, `Playlist.ts`, `Track.ts` | session rows (`source_type` browser/electron/external; only live sessions exist), playlists (`sequential`/`shuffle`), tracks (`kind` music/jingle) and `LibraryMeta`. |
| `Audience.ts` | `Audience` is `AudienceLocked` or `AudienceReport` (discriminated on `locked`); report has `totals`, `daily`, and `countries`/`devices`/`browsers`/`referrers` dimensions; `AUDIENCE_WINDOWS = [7, 30, 90]`. See [listener analytics](listener-analytics.md). |
| `Notification.ts` | `Notification` (level info/success/warning/error, category, `action {mode, label, url, detail{heading, points}}`, `read_at`), `NotificationPage` (`links.next`, `meta.unread_count`), `UnreadCount {unread_count, capped_at}`. See [notifications and email](notifications-and-email.md). |

## Shared lib helpers (in scope)

- `lib/utils.ts` `cn()` = `twMerge(clsx(...))`.
- `lib/format.ts`: `formatDate(iso, "relative" | "short" | "full")` (relative switches to "Apr 15" after 7 days; short is en-US month + day, full uses the viewer's locale), `formatDuration(seconds)` ("1h 23m", "1h", "45m 10s", "45s", "0m" for <=0; the "<1m" branch is unreachable), `formatDateRange`, `formatAirtime` (minutes floor, "<1m" under 60s), `formatBytes` (KB and MB as rounded integers, GB with one decimal), `formatTrackTime` ("3:07"), `formatClock` ("HH:MM:SS", floors fractions), `formatDateTime` ("Aug 29, 6:04 PM"), `countryName` (Intl.DisplayNames, falls back to the code), `countryFlag` (regional indicator emoji, empty for non-two-letter input).
- `lib/programme.ts`: `formatSlotInstant(iso, tz)` ("HH:MM" if within 24h, else "Mon 06:00", in the **station's** zone, falling back to the viewer's when the browser doesn't recognise it) and `describeProgramme(programme, tz, defaultName)` -> `{now, detail}` ("until 12:00 · then Main rotation"). See [schedule](schedule.md).
- `lib/notifications.ts`: `notificationHref` (resolves against `window.location.origin`; same-origin becomes a client route; non-http(s) schemes such as `javascript:` are refused), `resolveNotificationAction` (`none` when there is no action or its URL is refused; `expand` only if `mode === "expand"` and `detail.points` is non-empty; otherwise `link`), `formatUnreadCount(count, cappedAt)` ("99+"), level classes (no state colours: warning is neutral, success violet, error `fault-text`).
- `lib/echo.ts`: `getEcho()` singleton, described under Realtime; `echoConnected(echo)`.
- `lib/embed.ts`: `EMBED_HEIGHT = 88`, `embedUrl(slug, options)`, `embedSnippet(slug, name, options)` (iframe with `allow="autoplay"`, `loading="lazy"`), `parseEmbedOptions(searchParams)`; `EmbedOptions {volume?, mute?}` ride on the iframe address as `?volume=1&mute=1`, none set is the original player.
- `lib/seo.ts`: `DEFAULT_OG_IMAGE`, `metaDescription(text, 160)`, `pageMetadata({title, description, path})`.
- `lib/hlsRecovery.ts`: `createNetworkRecovery(hls, HlsCtor, giveUp)`.
- Not documented here (feature libraries): `audioEngine.ts`, `broadcast.ts`, `queueStore.ts`, `micPrefs.ts`, `milestones.ts`, `listenerLibrary.ts`, `useAudioLevels.ts`, `useEngine.ts`, `useCoarsePointer.ts`, `google-auth.ts`, `hlsPlaylistLoader.ts`, `share.ts`, `socialLinks.ts`.

### Echo details

`getEcho()` builds `new Echo({broadcaster: "pusher", key, cluster: "mt1", wsHost, wsPort/wssPort, forceTLS: true, enabledTransports: ["ws","wss"]})` once per tab. Private-channel signing is a custom `channelAuthorization.customHandler` that `POST`s `{socket_id, channel_name}` to `NEXT_PUBLIC_BROADCAST_AUTH_URL` with `credentials: "include"` (pusher-js's built-in transport cannot send cookies). The API must list `broadcasting/auth` in `config/cors.php` `paths` (it does) with `supports_credentials` true (it is). A non-OK answer is handed back to pusher-js as an error so one rejected channel does not kill the shared socket. Returns null (no socket) during SSR or when key or auth URL is unset.

## Server versus client split

- Root, marketing, auth and dashboard layouts, `not-found`, `robots`, `manifest`, `getStation`, and all `page.tsx` that call `apiFetch` are server components (dynamic where they read cookies). The dashboard layout does the identity fetches on the server and hands plain props to client providers.
- Anything with state, effects, browser APIs, axios or Echo carries `"use client"`. Across `app`, `components`, `contexts`, `hooks` and `lib` about 124 files declare it (of 192 `.tsx` files under `app` and `components`).
- Server pages under `/dashboard` (overview, library, audience, schedule, settings, broadcasts) call `apiFetch` themselves; live pieces (status, listeners, notifications, studio) are client components polling with axios or the public feed.
- Two auth cookies, different owners: `token` (HttpOnly, set and cleared by the API) and `user` (JSON identity cache written by the client, 7 days, `plan` stripped). They drift; `getSession()` and the dashboard layout both require both.

## Surfaces

- Every web page inherits the root layout, fonts, tokens, Toaster and (in production) the four analytics/SEO scripts.
- `/dashboard/**` additionally gets the provider tree, the sidebar shell and the dashboard error boundary.
- Marketing (`app/[locale]/(marketing)/layout.tsx`) and the homepage (`app/[locale]/(home)/layout.tsx`) are `data-surface="marketing"` on `bg-background` with `Navbar` and `Footer`, no page-wide width cap (each page caps its own measure). The auth layout is also `data-surface="marketing"`: a slim bar with the wordmark and "Back to home", the card centred below. See [marketing-site-help-blog](marketing-site-help-blog.md) and [auth](auth.md).
- `/hls-proxy/[...path]` (dev only) reads `LIQUIDSOAP_HLS_DIR` from disk: 404 unless `NODE_ENV === "development"`, path-traversal guard (`startsWith(HLS_DIR + sep)`), only `.m3u8/.aac/.ts/.m4s/.mp4`, `Cache-Control` no-cache for manifests and immutable for segments, `Access-Control-Allow-Origin: *`. Point the API at it with `LIQUIDSOAP_HLS_BASE_URL=http://localhost:3000/hls-proxy`.
- Mobile app does not share this code; it has its own stack, see [mobile-app-shell-and-auth](mobile-app-shell-and-auth.md).

## Gaps and traps

1. **Light theme is dead code.** `:root` holds a full light palette and `next-themes` is a dependency, but `<html class="dark">` is hardcoded, `viewport.colorScheme` is `"dark"`, there is no `ThemeProvider` and no toggle. Editing the `:root` tokens changes nothing visible.
2. **Sonner theme follows the OS, not the page.** `useTheme()` with no provider yields `"system"`, so a light-mode OS gets light-theme toast internals on a dark page. The popover-token overrides hide most of it.
3. **The `sidebar_state` cookie is written but never read.** `SidebarProvider` writes it on every toggle, but `dashboard/layout.tsx` never reads it and passes no `defaultOpen`, so the collapsed state does not survive a reload. The privacy page still lists the cookie as a preference.
4. **`lib/axios.ts` `getCookie("token")` is effectively dead** for current sessions (the cookie is HttpOnly). Auth works only through `withCredentials` and the API's cookie-to-bearer middleware, so a deployment where the API and web are on unrelated origins or cookie domains would 401 everything. `clearAuth()` cannot clear the HttpOnly token either; only `POST /logout` can.
5. **`proxy.ts` is not a security boundary.** It trusts a client-writable `user` cookie and only checks that `token` exists. The dashboard layout repeats the same cookie checks and the API is the actual authority.
6. **`dashboard/layout.tsx` `JSON.parse` is unguarded** on the `user` cookie (unlike `getSession()`, which is guarded); a malformed cookie throws in the layout, reaching `app/error.tsx` rather than redirecting. `proxy.ts` catches the parse error, but the layout has its own copy.
7. **`app/error.tsx` shows `error.message` to visitors** and never reports to Sentry (only `global-error.tsx` does; Sentry's `onRequestError` covers server-side errors). `app/dashboard/error.tsx` correctly hides it behind "Details".
8. **Analytics is unconditional.** Umami, GA, Clarity and JSON-LD load in production on every route including `/dashboard` and `/auth`; there is no consent banner and no route exclusion.
9. **Two font stacks.** Inside the design-system scope (dashboard, homepage, help/blog/legal, auth) `app/dashboard.css` re-points the body and mono variables at Bricolage and IBM Plex Mono; outside it (the public player page, the embed, the root 404/error pages) the root layout's Onest and JetBrains Mono apply. Changing the root layout's body font only changes those.
10. **No CSP.** Only frame, nosniff and referrer headers exist. `/embed` intentionally has no frame restriction.
11. **`useNotifications` comment is stale.** Its doc says there is no push transport and `BROADCAST_CONNECTION=log`; the app now has Echo, but notifications still poll every 60s and are not wired to it.
12. **Three copies of the playback ladder.** `useStreamPlayback` is used only by `EmbedPlayer`; `PlayerView` and `HeroStationPlayer` have their own HLS/Icecast logic (each calls `useListenerSession` and `createNetworkRecovery` itself). Fixes to HLS handling must be made in all three.
13. **`ProRequestContext` default is a silent no-op**, and `usePlan()` null makes every locked-state hook return unlocked, so if the `/user` fetch fails in the layout, upsell buttons vanish and nothing tells the user why. This is deliberate (never lock out a payer) but easy to mistake for a bug.
14. **`Tooltip` needs a provider that only `PlayerView` mounts.** No layout wraps `TooltipProvider`; adding a tooltip anywhere else without its own provider will throw at render.
15. **`actions/auth.ts` is in a folder named for server actions but is client code.** `saveAuth` accepts a token argument and discards it.
16. **`Station` and `StationStatus` are one hand-maintained type for several payload shapes.** Optional fields (`schedules`, `encoder`, `programme`, `stats`, `indexable`) exist only on some endpoints; `state` on `Station` cannot be `starting`. Nothing checks these against the API. `Plan.watermarked` and `Station.watermarked` are documented as dead and must not be rendered.
17. **`PRO_AVAILABLE = false` and `PRO_PRICE_USD = 20` are client constants**, not read from the API (the `plans` table has no price). The payment email's `AccessRequestController::PRICES_USD['1-month']` is the same number kept by hand; a test in `AccessRequestReviewTest` fails when they differ.
18. **`next.config.ts` image host is computed at config load** from `NEXT_PUBLIC_API_URL`; a build without it silently allows `api.gocast.fm` only. Only `https` is allowed for the API host, so an http API in a non-development environment cannot serve optimized artwork.
19. **Proxy matcher exclusions are prefix matches** (`api`, `embed`), so any future top-level route starting with those letters is silently unprotected by `proxy.ts`.
20. **Sentry `webpack:` options are mostly inert.** `automaticVercelMonitors` only acts when `process.env.VERCEL` is set (`getFinalConfigObjectUtils.js` `maybeGetVercelCronsConfig`), and this deploy is a VPS. `treeshake.removeDebugLogging` is applied only in Sentry's webpack config path (`config/webpack.js`); `npm run build` passes no `--webpack` flag, so whether `next build` uses Turbopack or webpack here needs a real build to confirm.
21. **`useStationStatus` does not stop on hidden tabs, it just skips the read**; the timer keeps firing at the current pace. Cheap, but the code comment "polling stops" overstates it.
22. **`client/.env.example` omits `INTERNAL_API_URL` and `INTERNAL_ICECAST_URL`**, both of which the code reads.

## Tests

- Unit and component tests: Vitest 4 + Testing Library (jsdom), `npm test`, config `vitest.config.mts` + `vitest.setup.ts`, colocated `*.test.ts(x)` (`lib/*.test.ts`, `components/ds/*.test.tsx`, dashboard component tests). 101 tests as of 2026-10-01.
- Playwright e2e under `client/tests/e2e`: `auth.spec.ts` (protected-route redirect, bad credentials, sign-in/out, unverified block, register + verify, password reset, email change, password change, account deletion, Google auth popup), `help-screenshots.spec.ts` (`@screenshots`), `dashboard-visual.spec.ts` (`@visual`, `npm run test:visual`), `support/auth.ts`. `playwright.config.ts` starts the API and `npm run dev` unless they're already running (`reuseExistingServer` outside CI); CI: one worker, 2 retries; Chromium only, 30s timeout.
- `npm run lint` (including the dashboard guardrails) and `tsc` via `next build`.

## History

- Translate-safe DOM patch, Sentry ignore list, root-layout font swap and the dashboard error boundary are described in memory notes and commits (`045b494`, `ea570df`); the console redesign that introduced the state tokens is in `docs/` design notes. Treat those as history, this file as the spec.

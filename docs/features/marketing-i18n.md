---
feature: Public site translations (i18n)
verified: 2026-11-29 on feat/i18n-public (uncommitted); every public page checked in both languages against the running dev server (status, h1, html lang, hreflang); homepage also headless Playwright at 390 and 1440
sources:
  - client/lib/i18n.ts
  - client/lib/i18n.test.ts
  - client/i18n/request.ts
  - client/proxy.ts
  - client/next.config.ts
  - client/app/[locale]/layout.tsx
  - client/app/[locale]/(home)/page.tsx
  - client/app/[locale]/(marketing)/layout.tsx
  - client/app/[locale]/not-found.tsx
  - client/components/common/EnglishOnlyLayout.tsx
  - client/components/use-cases/UseCaseMessages.tsx
  - client/components/use-cases/UseCaseFaq.tsx
  - client/app/[locale]/(marketing)/blog/_content/articles.ts
  - client/app/[locale]/(marketing)/blog/_content/es/articles.ts
  - client/app/[locale]/(marketing)/help/_content/articles.ts
  - client/app/[locale]/(marketing)/help/_content/es/articles.ts
  - client/lib/seo.ts
  - docs/i18n-spanish-style.md
  - client/app/global-not-found.tsx
  - client/app/sitemap.ts
  - client/components/common/RootDocument.tsx
  - client/lib/rootMetadata.ts
  - client/components/homepage/LanguageSwitcher.tsx
fingerprint: 266773f0364f8ab6
---

# Public site translations

The public site is translated with [next-intl](https://next-intl.dev). The
dashboard, auth pages, player page and embed are English and are not part of
this.

## What exists

| Language | Prefix | Translated pages |
|---|---|---|
| English | none (`/`, `/blog`, …) | everything |
| Spanish | `/es` | everything except Terms and Privacy: homepage, the 10 `/for/*` pages, blog (index + 6 posts), help (index + 17 articles), the 404 |

**Terms and Privacy are English only, on purpose** (a translated contract is
a second contract): `/es/terms` and `/es/privacy` 404 via
`components/common/EnglishOnlyLayout.tsx`, used as those routes' layout.tsx
(and Discover's, which is redirected anyway). Spanish pages link to the
English legal pages.

`TRANSLATED` in `client/lib/i18n.ts` is the list of Spanish paths. It is
written out by hand, not derived from the registries, so the client-side
language switch can import it without pulling every article body into the
bundle; `lib/i18n.test.ts` fails if it disagrees with the registries. An `/es`
URL serving English copy is exactly the duplicate content hreflang exists to
prevent, so anything without a translation 404s under `/es` and links to it go
to the English URL (`localeHref()`).

## Where each kind of copy lives

| Page | English | Spanish |
|---|---|---|
| Homepage, navbar, footer, 404, blog/help page chrome, help category names | `messages/en.json` | `messages/es.json` |
| `/for/<slug>` | `messages/*.json` → `For.<slug>` (page.tsx keeps icons, plan tags, FAQ hrefs) | same namespace |
| Blog post | `blog/_content/<slug>.tsx` + its `ARTICLES` entry | `blog/_content/es/<slug>.tsx` exporting `meta` + Body, registered in `es/articles.ts` |
| Help article | `help/_content/<slug>.tsx` + its `HELP_ARTICLES` entry | `help/_content/es/<slug>.tsx`, same shape, `es/articles.ts` |

- `getArticle(slug, locale)` / `getHelpArticle(slug, locale)` return undefined when the post has no translation, so the `[slug]` page 404s and the index/rail/related lists leave it out (`articlesFor`, `articlesInCategory`).
- A translation replaces title, description (and the blog's metaDescription, readingTime, FAQs); dates, image, category, `pro` and `related` stay the English entry's.
- Long-form translations keep every heading `id` exactly as in English (anchors and cross-links use them), and link to `/es/blog/…` and `/es/help/…`.
- **The dashboard is English**, so the Spanish help keeps app labels in English inside the Spanish sentence («Pulsa **Go Live**»), and names that appear in screenshots (playlist/slot names) stay English too.
- `/for` copy is kept out of the browser bundle except on its own page: `app/[locale]/layout.tsx` sends every namespace but `For` to the client, and each `/for` page wraps itself in `<UseCaseMessages page="<slug>">` to hand its own down to its demo components.
- `faqsFromMessages()` builds a `/for` page's FAQ from `<key>.q`, `<key>.a` and optional `<key>.link`; the href stays in code.

Voice and glossary for Spanish: `docs/i18n-spanish-style.md`.

## How a request is routed

- `client/proxy.ts` `localeRouting()`:
  - `/en` and `/en/…` → **308** to the unprefixed URL (one address per English page).
  - an unprefixed path whose first segment is in `PUBLIC_SITE_SEGMENTS` → **rewritten** to `/en/…` (the address bar keeps `/blog`).
  - `/es/…` → passes through to `app/[locale]`.
  - everything else (dashboard, auth, station, embed, files in `public/`, route handlers) is untouched.
- **A new public page needs its first path segment added to `PUBLIC_SITE_SEGMENTS`**, or it 404s.
- There is **no Accept-Language detection and no locale cookie**. `/` is English for everyone. The footer's language switch (`LanguageSwitcher`) is how a visitor changes language. A header-based redirect would serve crawlers and people different pages for the same URL.

## Root layouts (the structural change)

There is **no `app/layout.tsx`**. `<html lang>` can only be set by the root
layout, and the language is a route param, so `app/[locale]/layout.tsx` is the
public site's root layout. The other trees each have their own root layout:
`app/dashboard/layout.tsx`, `app/auth/layout.tsx`, `app/station/layout.tsx` and
`app/embed/layout.tsx`. All of them render `components/common/RootDocument.tsx`
(fonts, analytics scripts, JSON-LD, toasters) and export
`lib/rootMetadata.ts`.

Consequences:

- Navigating **between** trees (homepage → `/auth/register`, dashboard → `/help`, player page → `/`) is a **full page load**, not a client-side navigation.
- A URL that matches nothing renders `app/global-not-found.tsx` (`experimental.globalNotFound`). Each tree also has its own `not-found.tsx` and `error.tsx`, which re-export `components/common/NotFoundView` and `ErrorView`.

## How components get the language

- `i18n/request.ts` reads the `[locale]` **root param** through `next/root-params` (`experimental.rootParams`). Don't switch this to next-intl's `setRequestLocale()`: it is deprecated, and under Next 16.2 it left the page's server components in English while the metadata came out in Spanish.
- Components call `useTranslations("Namespace")` (client components and non-async server components) or `await getTranslations("Namespace")` (async ones).
- Message namespaces: one per homepage section (`Hero`, `Listen`, `HowItWorks`, `Studio`, `Programme`, `UseCases`, `ListenerLibrary`, `Pricing`, `Cta`, `TrustCues`, `Nav`, `Footer`, `Metadata`), plus `Blog`, `Help`, `NotFound` and `For.<slug>`.
- Components that read messages (`TrustCues`, the navbar, footer, everything in `components/homepage` and `components/use-cases`) **may not be imported from the dashboard, auth, station or embed trees**, where there is no provider.
- Dates on the blog are formatted with `timeZone: "UTC"`: they are calendar days, and in a zone west of UTC "2026-05-01" printed as 30 April (also true of `main` before this).

## SEO

- Each translated page is its own canonical and lists `hreflang` alternates for the languages it exists in, plus `x-default` → English (`languageAlternates()`).
- `og:locale` is `en_US` / `es_ES` (`OG_LOCALE`).
- `app/sitemap.ts` `withTranslations()` emits one entry per language for translated pages, each with the full alternate set.

## Guards (tests)

- `lib/i18n.test.ts`:
  - `en` and `es` must have identical key trees. A missing key renders as its raw path on the page.
  - `TRANSLATED.es` must equal the set of pages that have Spanish content (index pages + `For.<slug>` namespaces + blog/help translations), and must not contain `/terms` or `/privacy`.
  - `Pricing.pro.features` must equal `PRO_FEATURES` in `interfaces/Plan.ts`. The homepage keeps its own copy of that list so it can be translated.
- `components/homepage/no-payment-method-on-public-site.test.ts` scans `messages/` too, and includes the Spanish words (`cripto…`, `moneda digital`).

## Publishing new content

- **A new blog post or help article** must ship with its Spanish file (`_content/es/<slug>.tsx` + a line in `es/articles.ts`) and its path in `TRANSLATED.es`. Shipping English only also works: it simply has no `/es` URL, but then leave it out of `TRANSLATED.es` or the test fails.
- **A new `/for` page**: copy in `For.<slug>` in both message files, wrap the page in `UseCaseMessages`, metadata via `pageMetadata({ …, locale })`, path in `TRANSLATED.es` and `PUBLIC_SITE_SEGMENTS` already covers `for`.
- **A new public page in a new first segment** also needs that segment in `PUBLIC_SITE_SEGMENTS`. An English-only page uses `EnglishOnlyLayout` as its layout.

## Known gaps

- A URL that matches no route at all (`/es/nope`) gets `global-not-found`, which is English; a 404 raised by a Spanish page (`/es/terms`, a missing post) is Spanish.
- The `ProAccessDialog` form on the Custom pricing card and catalog `badge` text (admin data) stay English on `/es`.
- Help screenshots show the English dashboard.
- The homepage's "All Tracks" is "Todas las canciones" in Spanish, but the dashboard still says "All Tracks".
- The JSON-LD `description` is English on both languages.

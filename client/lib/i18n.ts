/**
 * The public site's languages (docs/features/marketing-i18n.md).
 *
 * English is the default and has no prefix: `/`, `/blog`, `/for/churches`
 * keep the URLs they rank under today. Every other language lives under its
 * own prefix (`/es`, `/es/…`), so each one is a separate URL a search engine
 * can index and the `hreflang` alternates can point at.
 *
 * Only the public site is translated. The dashboard, the auth pages, the
 * player page and the embed are English and sit outside `app/[locale]`.
 */

export const LOCALES = ["en", "es"] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = "en"

export function isLocale(value: string | undefined): value is Locale {
  return (LOCALES as readonly string[]).includes(value ?? "")
}

/** Open Graph wants a territory: `es` alone is not a valid og:locale. */
export const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
}

/**
 * The pages that exist in each non-default language, written out rather than
 * derived from the article registries so the footer's client-side language
 * switch can import it without pulling every article body into the bundle
 * (lib/i18n.test.ts checks it against the registries). A page is listed here
 * only once its copy is actually translated: an untranslated page under
 * `/es` would be English content claiming to be Spanish, which is exactly
 * what hreflang exists to prevent.
 *
 * Everything not listed 404s under that prefix (the `notFound()` guards in
 * the route layouts) and every link to it from a translated page goes to the
 * English URL instead (`localeHref`).
 */
const TRANSLATED: Record<Exclude<Locale, "en">, readonly string[]> = {
  es: [
    "/",
    // Audience pages (lib/use-cases.ts)
    "/for/churches",
    "/for/djs",
    "/for/news",
    "/for/musicians",
    "/for/community-radio",
    "/for/fm-simulcast",
    "/for/student-radio",
    "/for/ai-radio",
    "/for/diaspora-radio",
    "/for/mosques",
    // Blog (blog/_content/es/articles.ts)
    "/blog",
    "/blog/broadcasting-from-your-phone",
    "/blog/how-to-schedule-playlists-on-your-radio-station",
    "/blog/how-does-an-internet-radio-station-work",
    "/blog/how-much-does-it-cost-to-run-an-internet-radio-station",
    "/blog/keep-your-radio-station-on-air-24-7",
    "/blog/how-to-start-an-internet-radio-station-2026",
    // Help (help/_content/es/articles.ts)
    "/help",
    "/help/create-your-account",
    "/help/create-your-station",
    "/help/your-player-page",
    "/help/free-and-pro",
    "/help/turning-your-station-on-and-off",
    "/help/go-live-from-your-browser",
    "/help/using-the-studio",
    "/help/broadcast-from-butt-or-mixxx",
    "/help/upload-your-music",
    "/help/playlists-and-the-rotation",
    "/help/schedule-playlists-by-time",
    "/help/share-your-station",
    "/help/embed-the-player",
    "/help/read-your-audience-page",
    "/help/nobody-can-hear-my-station",
    "/help/my-encoder-wont-connect",
    "/help/my-station-went-off-air",
    // Not /terms or /privacy: the legal pages are English only, on purpose.
  ],
}

export function isTranslated(locale: Locale, path: string): boolean {
  if (locale === "en") return true
  return TRANSLATED[locale].includes(path)
}

/** Every path translated into `locale` (lib/i18n.test.ts checks it against the registries). */
export function translatedPaths(locale: Exclude<Locale, "en">): readonly string[] {
  return TRANSLATED[locale]
}

/** The locales a path exists in, for `hreflang` alternates and the sitemap. */
export function localesFor(path: string): Locale[] {
  return LOCALES.filter((l) => isTranslated(l, path))
}

/**
 * The URL of `path` in `locale`, or its English URL when that page has not
 * been translated. `path` is the unprefixed path, with any `#hash` or
 * `?query` kept on the end.
 */
export function localeHref(locale: Locale, path: string): string {
  if (locale === DEFAULT_LOCALE) return path
  const match = path.match(/^([^?#]*)(.*)$/)
  const pathname = match?.[1] || "/"
  const rest = match?.[2] ?? ""
  if (!isTranslated(locale, pathname)) return path
  return `/${locale}${pathname === "/" ? "" : pathname}${rest}`
}

/**
 * `{ en: "/", es: "/es", "x-default": "/" }` for the locales `path` exists
 * in: the shape Next's `alternates.languages` and the sitemap both take.
 */
export function languageAlternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {}
  for (const l of localesFor(path)) languages[l] = localeHref(l, path)
  languages["x-default"] = path
  return languages
}

/**
 * The unprefixed paths served by `app/[locale]`. The proxy rewrites these to
 * `/en/…` internally; everything else (dashboard, auth, station, embed,
 * route handlers, files in public/) is left alone. A new public page needs
 * its first segment added here, or it 404s.
 */
export const PUBLIC_SITE_SEGMENTS = ["", "for", "blog", "help", "terms", "privacy", "discover"] as const

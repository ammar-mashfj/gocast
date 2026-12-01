import type { MetadataRoute } from "next"
import { env } from "@/lib/env"
import { ARTICLES } from "./[locale]/(marketing)/blog/_content/articles"
import { HELP_ARTICLES } from "./[locale]/(marketing)/help/_content/articles"
import { LEGAL_UPDATED } from "@/lib/legal"
import { USE_CASE_PAGES } from "@/lib/use-cases"
import { LOCALES, isTranslated, languageAlternates, localeHref } from "@/lib/i18n"

/**
 * The site's own pages: home, audience pages, blog, help, legal.
 *
 * Stations live in their own file, app/station/sitemap.ts, served at
 * /station/sitemap.xml and listed beside this one in robots.txt. They change
 * on a different clock — an owner's edit, not a deploy — and keeping them
 * apart means an API outage empties that file rather than this one.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = env.appUrl

  // Real dates or none. `lastModified: now` stamped every page as changed on
  // every build, and Google stops trusting a sitemap's lastmod once it notices
  // the dates move without the pages doing so — which costs the articles
  // below, whose dates are real, their fast re-crawl too.
  const newestPost = latest(ARTICLES.map((a) => a.updated ?? a.date))
  const newestHelp = latest(HELP_ARTICLES.map((a) => a.updated))

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/blog`, lastModified: newestPost, changeFrequency: "weekly", priority: 0.6 },
    { url: `${base}/help`, lastModified: newestHelp, changeFrequency: "weekly", priority: 0.6 },
    // The same dates the pages print as "Last updated".
    { url: `${base}/privacy`, lastModified: new Date(LEGAL_UPDATED.privacy), changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: new Date(LEGAL_UPDATED.terms), changeFrequency: "yearly", priority: 0.3 },
  ]

  // Derived from the article registry so publishing a post is a one-file
  // change — a hardcoded list here silently leaves new articles unindexed.
  const articleRoutes: MetadataRoute.Sitemap = ARTICLES.map((a) => ({
    url: `${base}/blog/${a.slug}`,
    lastModified: new Date(a.updated ?? a.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  // Same reasoning as the blog routes above, and the same registry shape.
  // Help pages are indexed deliberately: "gocast encoder won't connect" is a
  // search somebody makes, and the answer should be ours rather than a forum's.
  const helpRoutes: MetadataRoute.Sitemap = HELP_ARTICLES.map((a) => ({
    url: `${base}/help/${a.slug}`,
    lastModified: new Date(a.updated),
    changeFrequency: "monthly",
    priority: 0.5,
  }))

  // Audience pages (/for/churches …): only the ones built, from their registry.
  // Priority under the homepage, above an article: they are landing pages.
  const useCaseRoutes: MetadataRoute.Sitemap = USE_CASE_PAGES.map((p) => ({
    url: `${base}/for/${p.slug}`,
    lastModified: new Date(p.updated),
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  return withTranslations(base, [...staticRoutes, ...useCaseRoutes, ...articleRoutes, ...helpRoutes])
}

/**
 * Each translated page gets its own entry, and every entry of a translated
 * page lists all its languages as alternates (lib/i18n.ts). Google wants the
 * hreflang set on each URL in the set, not only on the English one. Pages
 * with no translation are left as they were.
 */
function withTranslations(base: string, routes: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  return routes.flatMap((route) => {
    const path = route.url.slice(base.length) || "/"
    const locales = LOCALES.filter((l) => isTranslated(l, path))
    if (locales.length < 2) return [route]
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(path)).map(([lang, href]) => [lang, `${base}${href}`]),
    )
    return locales.map((l) => ({ ...route, url: `${base}${localeHref(l, path)}`, alternates: { languages } }))
  })
}

/** The most recent of a list of ISO dates, or undefined for an empty list. */
function latest(dates: string[]): Date | undefined {
  const sorted = [...dates].sort()
  return sorted.length ? new Date(sorted[sorted.length - 1]) : undefined
}

import { describe, expect, it } from "vitest"
import en from "@/messages/en.json"
import es from "@/messages/es.json"
import { PRO_FEATURES } from "@/interfaces/Plan"
import { USE_CASE_PAGES } from "@/lib/use-cases"
import { ARTICLES, getArticle } from "@/app/[locale]/(marketing)/blog/_content/articles"
import { HELP_ARTICLES, getHelpArticle } from "@/app/[locale]/(marketing)/help/_content/articles"
import { isTranslated, languageAlternates, localeHref, translatedPaths } from "./i18n"

/** Every key path in a messages tree, e.g. "Hero.stage.steps.count". */
function keys(tree: object, prefix = ""): string[] {
  return Object.entries(tree).flatMap(([k, v]) =>
    v && typeof v === "object" ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  )
}

describe("messages", () => {
  // A key missing from one language renders as its raw key path on that page.
  it("has the same keys in every language", () => {
    expect(keys(es).sort()).toEqual(keys(en).sort())
  })

  // The homepage's Pro list is a copy of the dashboard's (PricingPlans): a
  // change to PRO_FEATURES has to reach the messages too, in both languages.
  it("lists the same Pro features as the dashboard", () => {
    expect(Object.values(en.Pricing.pro.features)).toEqual(PRO_FEATURES)
  })
})

describe("the Spanish site", () => {
  // TRANSLATED is written out by hand (so the client-side language switch can
  // read it without the article bodies); it has to say exactly which pages
  // have Spanish content, or hreflang and the sitemap point at 404s, or a
  // translated page is never linked.
  it("lists exactly the pages that have Spanish content", () => {
    const expected = [
      "/",
      "/blog",
      "/help",
      ...USE_CASE_PAGES.filter((p) => (es.For as Record<string, unknown>)[p.slug]).map((p) => `/for/${p.slug}`),
      ...ARTICLES.filter((a) => getArticle(a.slug, "es")).map((a) => `/blog/${a.slug}`),
      ...HELP_ARTICLES.filter((a) => getHelpArticle(a.slug, "es")).map((a) => `/help/${a.slug}`),
    ]
    expect([...translatedPaths("es")].sort()).toEqual(expected.sort())
  })

  it("keeps the legal pages English only", () => {
    expect(isTranslated("es", "/terms")).toBe(false)
    expect(isTranslated("es", "/privacy")).toBe(false)
  })
})

describe("localeHref", () => {
  it("leaves English unprefixed", () => {
    expect(localeHref("en", "/")).toBe("/")
    expect(localeHref("en", "/blog")).toBe("/blog")
  })

  it("prefixes a translated page and keeps its hash", () => {
    expect(localeHref("es", "/")).toBe("/es")
    expect(localeHref("es", "/#pricing")).toBe("/es#pricing")
  })

  it("falls back to English for a page with no translation", () => {
    expect(localeHref("es", "/terms")).toBe("/terms")
  })

  it("lists only the languages a page exists in", () => {
    expect(languageAlternates("/")).toEqual({ en: "/", es: "/es", "x-default": "/" })
    expect(languageAlternates("/terms")).toEqual({ en: "/terms", "x-default": "/terms" })
  })
})

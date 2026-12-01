import type { Metadata } from "next"
import Link from "next/link"
import { getLocale, getTranslations } from "next-intl/server"
import { DEFAULT_OG_IMAGE } from "@/lib/seo"
import { ProTag } from "@/components/ds/Tag"
import { DEFAULT_LOCALE, OG_LOCALE, isLocale, languageAlternates, localeHref } from "@/lib/i18n"
import { CATEGORIES, articlesInCategory } from "./_content/articles"

export async function generateMetadata({ params }: PageProps<"/[locale]/help">): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: "Help.index" })
  return {
    // Absolute, for the reason given on the article route: the root layout
    // appends "— GoCast" to anything that is not.
    title: { absolute: t("metaTitle") },
    description: t("metaDescription"),
    alternates: { canonical: localeHref(locale, "/help"), languages: languageAlternates("/help") },
    openGraph: {
      type: "website",
      title: t("ogTitle"),
      description: t("ogDescription"),
      url: localeHref(locale, "/help"),
      siteName: "GoCast",
      locale: OG_LOCALE[locale],
      images: [{ ...DEFAULT_OG_IMAGE, alt: t("ogTitle") }],
    },
  }
}

/**
 * Every help article on one page, grouped.
 *
 * NOT paginated and not searched, and both are deliberate at this size. A
 * couple of dozen articles fit in one scroll, and Ctrl-F over a complete list
 * beats a search box that has to be right about synonyms. Revisit when the
 * list stops being scannable, not before.
 */
export default async function HelpIndexPage() {
  const raw = await getLocale()
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE
  const t = await getTranslations("Help")
  // Edge to edge: from lg each category is a row with its name and blurb in
  // a left column and the articles on the right.
  return (
    <main className="mx-auto w-full max-w-page px-gutter pt-12 pb-16 sm:pt-16 sm:pb-24">
      <header className="flex max-w-3xl flex-col gap-3.5">
        <h1 className="font-display text-section">{t("index.title")}</h1>
        <p className="text-section-lead text-muted-foreground text-pretty">
          {t.rich("index.lead", {
            email: (chunks) => (
              <a href="mailto:hello@gocast.fm" className="font-semibold text-on-air-text no-underline hover:text-foreground">
                {chunks}
              </a>
            ),
          })}
        </p>
      </header>

      <div className="mt-12 flex flex-col sm:mt-16">
        {CATEGORIES.map((category) => {
          const articles = articlesInCategory(category.id, locale)
          if (articles.length === 0) return null

          return (
            <section
              key={category.id}
              aria-labelledby={`cat-${category.id}`}
              className="grid gap-5 border-t border-line py-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12 lg:py-12"
            >
              <div className="flex flex-col gap-1.5 lg:sticky lg:top-24 lg:self-start">
                <h2 id={`cat-${category.id}`} className="font-display text-title">
                  {t(`categories.${category.id}.title`)}
                </h2>
                <p className="text-body text-muted-foreground text-pretty">{t(`categories.${category.id}.blurb`)}</p>
              </div>

              <ul className="flex flex-col gap-2.5">
                {articles.map((article) => (
                  <li key={article.slug}>
                    <Link
                      href={localeHref(locale, `/help/${article.slug}`)}
                      className="flex flex-col gap-1 rounded-well bg-card px-5 py-4 no-underline transition-colors hover:bg-surface-raised"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="text-body font-semibold text-foreground">{article.title}</span>
                        {article.pro && <ProTag />}
                      </span>
                      <span className="text-body-sm text-muted-foreground text-pretty">{article.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>

      <aside className="mt-4 flex flex-col gap-1 rounded-card bg-card p-6 sm:p-7">
        <p className="font-display text-title-sm">{t("index.blogTitle")}</p>
        <p className="text-body-sm text-muted-foreground">
          {t.rich("index.blogLead", {
            blog: (chunks) => (
              <Link href={localeHref(locale, "/blog")} className="font-semibold text-on-air-text no-underline hover:text-foreground">
                {chunks}
              </Link>
            ),
          })}
        </p>
      </aside>
    </main>
  )
}

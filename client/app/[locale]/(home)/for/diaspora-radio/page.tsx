import type { Metadata } from "next"
import Link from "next/link"
import { getLocale, getTranslations } from "next-intl/server"
import { Button } from "@/components/ds/Button"
import { ProTag, Tag } from "@/components/ds/Tag"
import { TrustCues } from "@/components/common/TrustCues"
import { Section, SectionIntro } from "@/components/homepage/Section"
import { DepartureBoard } from "@/components/use-cases/diaspora/DepartureBoard"
import { LanguagesDemo } from "@/components/use-cases/diaspora/LanguagesDemo"
import { UseCaseFaq, faqJsonLd, faqsFromMessages } from "@/components/use-cases/UseCaseFaq"
import { UseCaseMessages } from "@/components/use-cases/UseCaseMessages"
import { env } from "@/lib/env"
import { isLocale, localeHref } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"

/**
 * /for/diaspora-radio — the ninth audience page (docs/USE-CASE-PAGES-PLAN.md):
 * community stations abroad, in their own language.
 *
 * Its own shape: a hero cycling five languages, a departure board as the
 * centrepiece (one show, local times in each country), then a "your
 * language, end to end" split that is honest about the English dashboard.
 *
 * Checked 2026-11-23: the player is on the marketing surface, whose font
 * stack falls back to IBM Plex Sans Arabic (dashboard.css), so Arabic-script
 * names render; the dashboard has no translations (English only); slots run
 * in the station's own timezone, which the owner sets (TimezoneDialog);
 * country stats are Pro. No promise of reaching listeners where GoCast is
 * blocked. Never mention the Free idle check (off on prod).
 *
 * The copy is in messages/<locale>.json under `For.diaspora-radio`
 * (lib/i18n.ts); this file keeps the structure: list ids, link targets.
 */

const PATH = "/for/diaspora-radio"
const NS = "For.diaspora-radio"

export async function generateMetadata({ params }: PageProps<"/[locale]/for/diaspora-radio">): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: NS })
  return pageMetadata({ title: t("meta.title"), description: t("meta.description"), path: PATH, locale })
}

/** What can be in any language; the copy is `language.items.<id>`. */
const ANY_LANGUAGE = ["name", "description", "shows", "titles"] as const

/** The questions, in order; `href` is the help article the answer ends on. */
const FAQ_ITEMS = [
  { key: "language" },
  { key: "app" },
  { key: "home" },
  { key: "timezone", href: "/help/schedule-playlists-by-time" },
  { key: "music" },
  { key: "free", href: "/help/free-and-pro" },
] as const

export default async function DiasporaRadioPage() {
  const locale = await getLocale()
  const lang = isLocale(locale) ? locale : "en"
  const t = await getTranslations(NS)
  const faqs = faqsFromMessages(
    (key) => t(`faq.${key}`),
    FAQ_ITEMS.map((f) => ({ key: f.key, href: "href" in f ? localeHref(lang, f.href) : undefined })),
  )
  const url = `${env.appUrl}${localeHref(lang, PATH)}`
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: t("meta.title"),
        description: t("meta.description"),
        isPartOf: { "@id": `${env.appUrl}/#website` },
        about: { "@id": `${env.appUrl}/#organization` },
        inLanguage: lang,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "GoCast", item: `${env.appUrl}${localeHref(lang, "/")}` },
          { "@type": "ListItem", position: 2, name: t("breadcrumbLd"), item: url },
        ],
      },
      faqJsonLd(faqs),
    ],
  }

  return (
    <UseCaseMessages page="diaspora-radio">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section>
        <div className="mx-auto grid w-full max-w-page grid-cols-[minmax(0,1fr)] items-center gap-12 px-gutter pt-10 pb-14 sm:pt-16 sm:pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-16 lg:pt-20 lg:pb-28">
          <div className="flex min-w-0 flex-col gap-6">
            <nav aria-label={t("breadcrumbLabel")} className="eyebrow text-text-faint">
              <Link href={localeHref(lang, "/")} className="text-text-faint no-underline hover:text-foreground">
                GoCast
              </Link>
              <span aria-hidden className="px-2">/</span>
              <span aria-current="page">{t("breadcrumb")}</span>
            </nav>
            <h1 className="font-display text-hero text-balance sm:text-[clamp(2.75rem,1.6rem+3.6vw,4.75rem)]">
              {t("hero.title")}
            </h1>
            <p className="max-w-[34em] text-standfirst text-muted-foreground text-pretty">{t("hero.lead")}</p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button asChild size="xl" className="w-full sm:w-auto">
                <Link href="/auth/register" className="no-underline">
                  {t("cta")}
                </Link>
              </Button>
              <Link href="#board" className="text-body font-semibold text-muted-foreground no-underline hover:text-foreground">
                {t("hero.secondary")}
              </Link>
            </div>
            <TrustCues className="justify-start!" />
          </div>
          <div className="flex min-w-0 justify-center lg:justify-end">
            <LanguagesDemo />
          </div>
        </div>
      </section>

      <Section id="board">
        <SectionIntro split eyebrow={t("board.eyebrow")} title={t("board.title")} lead={t("board.lead")} />
        <DepartureBoard />
      </Section>

      <Section id="language">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-4">
            <span className="eyebrow text-text-faint">{t("language.eyebrow")}</span>
            <h2 className="font-display text-section text-balance">{t("language.title")}</h2>
            <p className="text-section-lead text-muted-foreground text-pretty">{t("language.lead")}</p>
          </div>
          <ul role="list" className="flex flex-col gap-2">
            {ANY_LANGUAGE.map((id) => (
              <li key={id} className="flex items-center justify-between gap-4 rounded-item bg-card px-5 py-4">
                <span className="text-body font-semibold">{t(`language.items.${id}`)}</span>
                <Tag variant="ok">{t("language.anyLanguage")}</Tag>
              </li>
            ))}
            <li className="flex items-center justify-between gap-4 rounded-item border border-line px-5 py-4">
              <span className="text-body text-muted-foreground">{t("language.dashboard")}</span>
              <Tag>{t("language.englishForNow")}</Tag>
            </li>
          </ul>
        </div>
      </Section>

      <Section id="pro" tone="card">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="flex flex-col gap-3.5">
            <div className="flex items-center gap-2.5">
              <span className="eyebrow text-text-faint">{t("pro.eyebrow")}</span>
              <ProTag />
            </div>
            <h2 className="font-display text-section text-balance">{t("pro.title")}</h2>
          </div>
          <div className="flex flex-col gap-4 text-section-lead text-muted-foreground text-pretty">
            <p>{t("pro.body1")}</p>
            <p>{t("pro.body2")}</p>
          </div>
        </div>
      </Section>

      <Section id="faq">
        <SectionIntro eyebrow={t("faq.eyebrow")} title={t("faq.title")} lead={t("faq.lead")} />
        <UseCaseFaq faqs={faqs} />
      </Section>

      <section className="border-t border-line">
        <div className="mx-auto flex w-full max-w-page flex-col items-center gap-6 px-gutter py-16 text-center sm:py-24 lg:py-32">
          <h2 className="font-display text-marquee text-balance">{t("closing.title")}</h2>
          <p className="max-w-[32em] text-standfirst text-muted-foreground text-pretty">{t("closing.lead")}</p>
          <Button asChild size="xl" className="w-full sm:w-auto">
            <Link href="/auth/register" className="no-underline">
              Start your community’s station
            </Link>
          </Button>
        </div>
      </section>
    </UseCaseMessages>
  )
}

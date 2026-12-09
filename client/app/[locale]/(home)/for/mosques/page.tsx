import type { Metadata } from "next"
import Link from "next/link"
import { getLocale, getTranslations } from "next-intl/server"
import { Button } from "@/components/ds/Button"
import { ProTag, Tag } from "@/components/ds/Tag"
import { TrustCues } from "@/components/common/TrustCues"
import { Section, SectionIntro } from "@/components/homepage/Section"
import { DayRibbon } from "@/components/use-cases/mosques/DayRibbon"
import { MosqueOnAirDemo } from "@/components/use-cases/mosques/MosqueOnAirDemo"
import { UseCaseFaq, faqJsonLd, faqsFromMessages } from "@/components/use-cases/UseCaseFaq"
import { UseCaseMessages } from "@/components/use-cases/UseCaseMessages"
import { env } from "@/lib/env"
import { isLocale, localeHref } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"

/**
 * /for/mosques — the tenth audience page (docs/USE-CASE-PAGES-PLAN.md): live
 * khutbah and lessons, Quran recitation between them. English first; the
 * plan names it a candidate for an Arabic version.
 *
 * Its own shape: a bilingual hero demo, a 24-hour sky ribbon as the
 * centrepiece, a "for those who can't come" list and a Ramadan band.
 *
 * Checked 2026-11-23: live from a browser is Free with no hour limit (the
 * Free idle check is off on prod — never mention it), so a long taraweeh is
 * fine while the tab stays open; AutoDJ recitation and the weekly schedule
 * are Pro; slots repeat WEEKLY, so the adhan cannot follow daily prayer
 * times — the FAQ says so (logged as a product gap); Arabic names and titles
 * render in the marketing surface's Arabic font, the dashboard is English.
 * Recitation recordings can be copyrighted, so the page points to the imam's
 * own recordings or ones the mosque has permission for.
 *
 * The copy is in messages/<locale>.json under `For.mosques` (lib/i18n.ts);
 * this file keeps the structure: list ids, plan tags, link targets.
 */

const PATH = "/for/mosques"
const NS = "For.mosques"

export async function generateMetadata({ params }: PageProps<"/[locale]/for/mosques">): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: NS })
  return pageMetadata({ title: t("meta.title"), description: t("meta.description"), path: PATH, locale })
}

/** Who listens from elsewhere; the copy is `who.items.<id>.{who,how}`. */
const FOR_WHO = ["elderly", "sisters", "workers", "families"] as const

/** The questions, in order; `href` is the help article the answer ends on. */
const FAQ_ITEMS = [
  { key: "adhan" },
  { key: "recitation", href: "/help/upload-your-music" },
  { key: "soundSystem", href: "/help/go-live-from-your-browser" },
  { key: "taraweeh" },
  { key: "arabic" },
  { key: "free", href: "/help/free-and-pro" },
] as const

export default async function MosquesPage() {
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
          { "@type": "ListItem", position: 2, name: t("breadcrumb"), item: url },
        ],
      },
      faqJsonLd(faqs),
    ],
  }

  return (
    <UseCaseMessages page="mosques">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero, mirrored like the news page: the station on the left. */}
      <section>
        <div className="mx-auto grid w-full max-w-page grid-cols-[minmax(0,1fr)] items-center gap-12 px-gutter pt-10 pb-14 sm:pt-16 sm:pb-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:pt-20 lg:pb-28">
          <div className="flex min-w-0 flex-col gap-6 lg:order-2">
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
              <Link href="#friday" className="text-body font-semibold text-muted-foreground no-underline hover:text-foreground">
                {t("hero.secondary")}
              </Link>
            </div>
            <TrustCues className="justify-start!" />
          </div>
          <div className="flex min-w-0 justify-center lg:order-1">
            <MosqueOnAirDemo />
          </div>
        </div>
      </section>

      <Section id="friday">
        <SectionIntro split eyebrow={t("friday.eyebrow")} title={t("friday.title")} lead={t("friday.lead")} />
        <DayRibbon />
        <div className="flex flex-wrap items-center gap-2.5 text-body-sm text-muted-foreground">
          <Tag variant="ok">Free</Tag> {t("friday.freeKey")}
          <span className="px-1 text-text-faint">·</span>
          <ProTag /> {t("friday.proKey")}
        </div>
      </Section>

      <Section id="who">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="flex flex-col gap-3.5">
            <span className="eyebrow text-text-faint">{t("who.eyebrow")}</span>
            <h2 className="font-display text-section text-balance">{t("who.title")}</h2>
          </div>
          <ul role="list" className="flex flex-col divide-y divide-line border-y border-line">
            {FOR_WHO.map((id) => (
              <li key={id} className="py-5 text-section-lead text-pretty">
                <span className="font-semibold text-foreground">{t(`who.items.${id}.who`)}</span>{" "}
                <span className="text-muted-foreground">{t(`who.items.${id}.how`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="ramadan" tone="card">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="flex flex-col gap-3.5">
            <div className="flex items-center gap-2.5">
              <span className="eyebrow text-text-faint">{t("ramadan.eyebrow")}</span>
              <Tag variant="ok">Free</Tag>
            </div>
            <h2 className="font-display text-section text-balance">{t("ramadan.title")}</h2>
          </div>
          <div className="flex flex-col gap-4 text-section-lead text-muted-foreground text-pretty">
            <p>{t("ramadan.body1")}</p>
            <p>{t("ramadan.body2")}</p>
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
              Start your mosque’s station
            </Link>
          </Button>
        </div>
      </section>
    </UseCaseMessages>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import { IconBellRinging, IconCode, IconMapPin, IconWorld } from "@tabler/icons-react"
import { Button } from "@/components/ds/Button"
import { ProTag, Tag } from "@/components/ds/Tag"
import { TrustCues } from "@/components/common/TrustCues"
import { Section, SectionIntro } from "@/components/homepage/Section"
import { HourClock } from "@/components/use-cases/news/HourClock"
import { NewsConsoleDemo } from "@/components/use-cases/news/NewsConsoleDemo"
import { getLocale, getTranslations } from "next-intl/server"
import { UseCaseFaq, faqJsonLd, faqsFromMessages } from "@/components/use-cases/UseCaseFaq"
import { UseCaseMessages } from "@/components/use-cases/UseCaseMessages"
import { env } from "@/lib/env"
import { isLocale, localeHref } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"

/**
 * /for/news — the third audience page (docs/USE-CASE-PAGES-PLAN.md):
 * hyperlocal, independent and exile newsrooms.
 *
 * Its own shape: the hero is mirrored (picture left), the centrepiece is a
 * radio hour clock, and the page leans on one Pro feature — on-time starts.
 *
 * Checked 2026-11-23 before promising "on the hour": `autodj_slots.start_mode`
 * hard is on main and on prod (52 hard slots in use). A hard slot hands out
 * only songs that end in time, else cuts the last with a 2 s fade; under 20 s
 * to go it starts that much early (docs/features/schedule.md). So: on the
 * hour, never late, up to 20s early at most — while AutoDJ is on air; a
 * live show always wins. A one-track slot longer than the track repeats it,
 * hence the FAQ's "make the slot as long as the bulletin". Never mention the
 * Free idle check (off on prod), and never promise anonymity or getting past
 * a block: nothing in the product does either.
 *
 * The copy is in messages/<locale>.json under `For.news` (lib/i18n.ts);
 * this file keeps the structure: icons, plan tags, link targets.
 */

const PATH = "/for/news"
const NS = "For.news"

export async function generateMetadata({ params }: PageProps<"/[locale]/for/news">): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: NS })
  return pageMetadata({ title: t("meta.title"), description: t("meta.description"), path: PATH, locale })
}

const FEATURES = [
  { id: "heard", icon: IconWorld, pro: false },
  { id: "told", icon: IconBellRinging, pro: false },
  { id: "embed", icon: IconCode, pro: true },
  { id: "where", icon: IconMapPin, pro: true },
] as const

/** The questions, in order; `href` is the help article the answer ends on. */
const FAQ_ITEMS = [
  { key: "onTheHour", href: "/help/schedule-playlists-by-time" },
  { key: "everyHour", href: "/help/playlists-and-the-rotation" },
  { key: "phone", href: "/blog/broadcasting-from-your-phone" },
  { key: "free", href: "/help/free-and-pro" },
  { key: "abroad" },
  { key: "music" },
] as const

export default async function NewsPage() {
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
    <UseCaseMessages page="news">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero, mirrored: the clock on the left, the pitch on the right. */}
      <section>
        <div className="mx-auto grid w-full max-w-page grid-cols-[minmax(0,1fr)] items-center gap-12 px-gutter pt-10 pb-14 sm:pt-16 sm:pb-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:pt-20 lg:pb-28">
          <div className="flex justify-center lg:order-2 lg:justify-start">
            <div className="flex flex-col gap-6">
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
                <Link href="#hour" className="text-body font-semibold text-muted-foreground no-underline hover:text-foreground">
                  {t("hero.secondary")}
                </Link>
              </div>
              <TrustCues className="justify-start!" />
            </div>
          </div>
          <div className="flex min-w-0 justify-center lg:order-1">
            <NewsConsoleDemo />
          </div>
        </div>
      </section>

      <Section id="hour">
        <SectionIntro split eyebrow={t("hour.eyebrow")} title={t("hour.title")} lead={t("hour.lead")} />
        <HourClock />
      </Section>

      <Section id="breaking">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-3.5">
            <div className="flex items-center gap-2.5">
              <span className="eyebrow text-text-faint">{t("breaking.eyebrow")}</span>
              <Tag variant="ok">Free</Tag>
            </div>
            <h2 className="font-display text-section text-balance">{t("breaking.title")}</h2>
          </div>
          <div className="flex flex-col gap-4 text-section-lead text-muted-foreground text-pretty">
            <p>{t("breaking.p1")}</p>
            <p>{t("breaking.p2")}</p>
          </div>
        </div>
      </Section>

      <Section id="features">
        <SectionIntro eyebrow={t("features.eyebrow")} title={t("features.title")} lead={t("features.lead")} />
        <ul role="list" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {FEATURES.map((f) => (
            <li key={f.id} className="flex flex-col gap-4 rounded-card bg-card p-5">
              <div className="flex items-center justify-between gap-3">
                <f.icon size={24} aria-hidden className="text-foreground" />
                {f.pro ? <ProTag /> : <Tag variant="ok">Free</Tag>}
              </div>
              <h3 className="font-display text-heading">{t(`features.items.${f.id}.title`)}</h3>
              <p className="text-body-sm text-muted-foreground text-pretty">{t(`features.items.${f.id}.body`)}</p>
            </li>
          ))}
        </ul>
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
              {t("cta")}
            </Link>
          </Button>
        </div>
      </section>
    </UseCaseMessages>
  )
}

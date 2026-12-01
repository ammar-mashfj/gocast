import type { Metadata } from "next"
import Link from "next/link"
import { IconBroadcast, IconChartBar, IconCode, IconLink, IconUsers } from "@tabler/icons-react"
import { Button } from "@/components/ds/Button"
import { ProTag } from "@/components/ds/Tag"
import { Section, SectionIntro } from "@/components/homepage/Section"
import { SignalChain } from "@/components/use-cases/fm/SignalChain"
import { SimulcastMonitorDemo } from "@/components/use-cases/fm/SimulcastMonitorDemo"
import { getLocale, getTranslations } from "next-intl/server"
import { UseCaseFaq, faqJsonLd, faqsFromMessages } from "@/components/use-cases/UseCaseFaq"
import { UseCaseMessages } from "@/components/use-cases/UseCaseMessages"
import { env } from "@/lib/env"
import { isLocale, localeHref } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"

/**
 * /for/fm-simulcast — the sixth audience page (docs/USE-CASE-PAGES-PLAN.md):
 * FM and AM stations putting their broadcast online. The only Pro-first page:
 * encoder ingest is Pro (harbor auth `canUseEncoder`, StreamKeyController), so
 * the hero says so and the CTA is Get Pro (sign-up, as the pricing card's Pro
 * button does; checkout needs an account).
 *
 * Its own shape: a Pro notice inside the hero, a signal-chain diagram as the
 * centrepiece, and a backup section.
 *
 * Checked 2026-11-23: the station speaks the Icecast 2 source protocol
 * (help: BUTT, Mixxx, RadioDJ, Audio Hijack, SAM, ffmpeg); output is 128 kbps
 * (AAC over HLS on the player, MP3 on the Icecast URL); listeners run ~15–20s behind; the station's source order is live > AutoDJ > silence
 * (station.blade.php `fallback`), so a dropped encoder falls to AutoDJ when
 * the library has music; public stream URL, embed, 1,000 listeners and
 * 90-day country stats are Pro; Custom is "Unlimited listeners". Shoutcast
 * and hardware encoders are NOT claimed (unverified). No latency figure is
 * given: it isn't measured for this path.
 *
 * The copy is in messages/<locale>.json under `For.fm-simulcast`
 * (lib/i18n.ts); this file keeps the structure: icons, link targets.
 */

const PATH = "/for/fm-simulcast"
const NS = "For.fm-simulcast"

export async function generateMetadata({ params }: PageProps<"/[locale]/for/fm-simulcast">): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: NS })
  return pageMetadata({ title: t("meta.title"), description: t("meta.description"), path: PATH, locale })
}

/** Each feature's copy is `For.fm-simulcast.features.items.<id>.{title,body}`. */
const FEATURES = [
  { id: "url", icon: IconLink },
  { id: "embed", icon: IconCode },
  { id: "listeners", icon: IconUsers },
  { id: "countries", icon: IconChartBar },
  { id: "nowPlaying", icon: IconBroadcast },
] as const

/** The questions, in order; `href` is the help article the answer ends on. */
const FAQ_ITEMS = [
  { key: "encoders", href: "/help/broadcast-from-butt-or-mixxx" },
  { key: "drops" },
  { key: "allDay" },
  { key: "licence" },
  { key: "same" },
  { key: "try", href: "/help/free-and-pro" },
] as const

export default async function FmSimulcastPage() {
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
    <UseCaseMessages page="fm-simulcast">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section>
        <div className="mx-auto grid w-full max-w-page grid-cols-[minmax(0,1fr)] items-center gap-12 px-gutter pt-10 pb-14 sm:pt-16 sm:pb-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:pt-20 lg:pb-28">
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
            {/* Said up front, as the plan requires: this page is a Pro page. */}
            <div className="flex max-w-[34em] items-start gap-3 rounded-item bg-card p-4">
              <ProTag className="mt-0.5" />
              <p className="text-body-sm text-muted-foreground text-pretty">
                {t.rich("hero.proNote", { pro: (chunks) => <span className="font-semibold text-foreground">{chunks}</span> })}
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button asChild size="xl" className="w-full sm:w-auto">
                <Link href="/auth/register" className="no-underline">
                  {t("cta")}
                </Link>
              </Button>
              <Link href={localeHref(lang, "/#pricing")} className="text-body font-semibold text-muted-foreground no-underline hover:text-foreground">
                {t("hero.secondary")}
              </Link>
            </div>
          </div>
          {/* min-w-0: a grid item is otherwise as wide as its content, and the
              monitor's rows would push the page past a phone's width. */}
          <div className="flex min-w-0 justify-center lg:justify-end">
            <SimulcastMonitorDemo />
          </div>
        </div>
      </section>

      <Section id="chain">
        <SectionIntro split eyebrow={t("chain.eyebrow")} title={t("chain.title")} lead={t("chain.lead")} />
        <SignalChain />
      </Section>

      <Section id="backup" tone="card">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="flex flex-col gap-3.5">
            <span className="eyebrow text-text-faint">{t("backup.eyebrow")}</span>
            <h2 className="font-display text-section text-balance">{t("backup.title")}</h2>
          </div>
          <div className="flex flex-col gap-4 text-section-lead text-muted-foreground text-pretty">
            <p>{t("backup.p1")}</p>
            <p>{t("backup.p2")}</p>
          </div>
        </div>
      </Section>

      <Section id="features">
        <SectionIntro eyebrow={t("features.eyebrow")} title={t("features.title")} lead={t("features.lead")} />
        <ul role="list" className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <li key={f.id} className="flex flex-col gap-3 border-t border-line pt-5">
              <f.icon size={24} aria-hidden className="text-foreground" />
              <h3 className="font-display text-heading">{t(`features.items.${f.id}.title`)}</h3>
              <p className="text-body text-muted-foreground text-pretty">{t(`features.items.${f.id}.body`)}</p>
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

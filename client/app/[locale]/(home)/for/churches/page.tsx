import type { Metadata } from "next"
import Link from "next/link"
import { IconBroadcast, IconCalendarRepeat, IconCode, IconHeartHandshake } from "@tabler/icons-react"
import { Button } from "@/components/ds/Button"
import { ProTag, Tag } from "@/components/ds/Tag"
import { TrustCues } from "@/components/common/TrustCues"
import { Section, SectionIntro } from "@/components/homepage/Section"
import { SetupChain, SundayRunSheet } from "@/components/use-cases/churches/ChurchPictures"
import { ChurchPlayerDemo } from "@/components/use-cases/churches/ChurchPlayerDemo"
import { getLocale, getTranslations } from "next-intl/server"
import { UseCaseFaq, faqJsonLd, faqsFromMessages } from "@/components/use-cases/UseCaseFaq"
import { UseCaseMessages } from "@/components/use-cases/UseCaseMessages"
import { env } from "@/lib/env"
import { isLocale, localeHref } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"

/**
 * /for/churches — the first audience page (docs/USE-CASE-PAGES-PLAN.md).
 *
 * Written for one search: a church that wants its services heard online,
 * by the people who can't be in the room. Every claim is checked against
 * the product: live from the browser is Free; AutoDJ, the schedule, the
 * embed and the 1,000-listener cap are Pro. Never mention the Free idle
 * check ("Still at the desk?"): it is built but switched off on prod.
 *
 * Static on purpose — no session read — so the page is prerendered and the
 * CTA is always sign-up (signed-in visitors are sent on from there).
 *
 * The copy is in messages/<locale>.json under `For.churches` (lib/i18n.ts);
 * this file keeps the structure: icons, plan tags, link targets.
 */

const PATH = "/for/churches"
const NS = "For.churches"

export async function generateMetadata({ params }: PageProps<"/[locale]/for/churches">): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: NS })
  return pageMetadata({ title: t("meta.title"), description: t("meta.description"), path: PATH, locale })
}

const FEATURES = [
  { id: "desk", icon: IconBroadcast, pro: false },
  { id: "everyone", icon: IconHeartHandshake, pro: false },
  { id: "music", icon: IconCalendarRepeat, pro: true },
  { id: "website", icon: IconCode, pro: true },
] as const

/** The questions, in order; `href` is the help article the answer ends on. */
const FAQ_ITEMS = [
  { key: "free", href: "/help/free-and-pro" },
  { key: "app" },
  { key: "desk", href: "/help/go-live-from-your-browser" },
  { key: "longService", href: "/help/my-station-went-off-air" },
  { key: "later", href: "/help/schedule-playlists-by-time" },
  { key: "songs" },
  { key: "website", href: "/help/embed-the-player" },
] as const

export default async function ChurchesPage() {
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
    <UseCaseMessages page="churches">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero: the pitch on the left, what a member sees on the right. */}
      <section>
        <div className="mx-auto grid w-full max-w-page grid-cols-[minmax(0,1fr)] items-center gap-12 px-gutter pt-10 pb-14 sm:pt-16 sm:pb-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 lg:pt-20 lg:pb-28">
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
              <Link href="#sunday" className="text-body font-semibold text-muted-foreground no-underline hover:text-foreground">
                {t("hero.secondary")}
              </Link>
            </div>
            {/* TrustCues centres itself (it was made for centred CTAs); the hero is left-aligned. */}
            <TrustCues className="justify-start!" />
          </div>
          <div className="flex min-w-0 justify-center lg:justify-end">
            <ChurchPlayerDemo />
          </div>
        </div>
      </section>

      <Section id="sunday">
        <SectionIntro split eyebrow={t("sunday.eyebrow")} title={t("sunday.title")} lead={t("sunday.lead")} />
        <SundayRunSheet />
      </Section>

      <Section id="setup">
        <SectionIntro eyebrow={t("setup.eyebrow")} title={t("setup.title")} lead={t("setup.lead")} />
        <SetupChain />
      </Section>

      <Section id="features">
        <SectionIntro eyebrow={t("features.eyebrow")} title={t("features.title")} lead={t("features.lead")} />
        <ul role="list" className="grid gap-3 sm:grid-cols-2 lg:gap-4">
          {FEATURES.map((f) => (
            <li key={f.id} className="flex flex-col gap-4 rounded-card bg-card p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="flex size-11 items-center justify-center rounded-item bg-surface-raised text-foreground">
                  <f.icon size={22} aria-hidden />
                </span>
                {f.pro ? <ProTag /> : <Tag variant="ok">Free</Tag>}
              </div>
              <h3 className="font-display text-card-title">{t(`features.items.${f.id}.title`)}</h3>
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
          <TrustCues />
        </div>
      </section>
    </UseCaseMessages>
  )
}

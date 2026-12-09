import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ds/Button"
import { ProTag, Tag } from "@/components/ds/Tag"
import { TrustCues } from "@/components/common/TrustCues"
import { Section, SectionIntro } from "@/components/homepage/Section"
import { CommunityOnAirDemo } from "@/components/use-cases/community/CommunityOnAirDemo"
import { HandoverPicture, PresenterRelay } from "@/components/use-cases/community/CommunityPictures"
import { getLocale, getTranslations } from "next-intl/server"
import { UseCaseFaq, faqJsonLd, faqsFromMessages } from "@/components/use-cases/UseCaseFaq"
import { UseCaseMessages } from "@/components/use-cases/UseCaseMessages"
import { env } from "@/lib/env"
import { isLocale, localeHref } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"

/**
 * /for/community-radio — the fifth audience page (docs/USE-CASE-PAGES-PLAN.md):
 * local groups with several volunteer presenters.
 *
 * Its own shape: a full-width headline over a split, and a horizontal relay
 * of presenters as the centrepiece.
 *
 * Checked 2026-11-23, and the page is careful about both:
 *  - There are NO presenter accounts: one login per station (no team or
 *    member model). Presenters sign in with the station's account; the Terms
 *    make the holder responsible for all activity. Said plainly in the FAQ.
 *  - There is NO public schedule: show times were retired from the web
 *    (2026-10-18). Never imply listeners can see what's on when.
 * What is real: the station takes one live source at a time; a presenter
 * whose Go live is blocked sees "You’re already live" and the page opens by
 * itself when that show ends (live/page.tsx polls every 3 s). Only a live
 * source blocks; going live takes over from AutoDJ at once. Recorded shows in
 * on-time slots are Pro. Never mention the Free idle check (off on prod).
 *
 * The copy is in messages/<locale>.json under `For.community-radio`
 * (lib/i18n.ts); this file keeps the structure: plan tags, link targets.
 */

const PATH = "/for/community-radio"
const NS = "For.community-radio"

export async function generateMetadata({ params }: PageProps<"/[locale]/for/community-radio">): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: NS })
  return pageMetadata({ title: t("meta.title"), description: t("meta.description"), path: PATH, locale })
}

/** Each point's copy is `For.community-radio.points.<id>.{title,body}`. */
const POINTS = [
  { id: "studio", plan: "free" as const },
  { id: "recorded", plan: "pro" as const },
  { id: "website", plan: "pro" as const },
]

/** The questions, in order; `href` is the help article the answer ends on. */
const FAQ_ITEMS = [
  { key: "logins" },
  { key: "twoAtOnce" },
  { key: "recorded", href: "/help/schedule-playlists-by-time" },
  { key: "schedule" },
  { key: "free", href: "/help/free-and-pro" },
  { key: "music" },
] as const

export default async function CommunityRadioPage() {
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
    <UseCaseMessages page="community-radio">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero: the headline runs the full measure; pitch and demo split under it. */}
      <section>
        <div className="mx-auto flex w-full max-w-page flex-col gap-10 px-gutter pt-10 pb-14 sm:pt-16 sm:pb-20 lg:gap-14 lg:pt-20 lg:pb-28">
          <div className="flex flex-col gap-6">
            <nav aria-label={t("breadcrumbLabel")} className="eyebrow text-text-faint">
              <Link href={localeHref(lang, "/")} className="text-text-faint no-underline hover:text-foreground">
                GoCast
              </Link>
              <span aria-hidden className="px-2">/</span>
              <span aria-current="page">{t("breadcrumb")}</span>
            </nav>
            <h1 className="max-w-[16em] font-display text-marquee text-balance max-[359px]:text-[2.25rem]">
              {t("hero.title")}
            </h1>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-16">
            <div className="flex flex-col gap-6">
              <p className="max-w-[34em] text-standfirst text-muted-foreground text-pretty">{t("hero.lead")}</p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button asChild size="xl" className="w-full sm:w-auto">
                  <Link href="/auth/register" className="no-underline">
                    {t("cta")}
                  </Link>
                </Button>
                <Link href="#evening" className="text-body font-semibold text-muted-foreground no-underline hover:text-foreground">
                  {t("hero.secondary")}
                </Link>
              </div>
              <TrustCues className="justify-start!" />
            </div>
            <div className="flex min-w-0 justify-center lg:justify-end">
              <CommunityOnAirDemo />
            </div>
          </div>
        </div>
      </section>

      <Section id="evening">
        <SectionIntro split eyebrow={t("evening.eyebrow")} title={t("evening.title")} lead={t("evening.lead")} />
        <PresenterRelay />
      </Section>

      <Section id="handover">
        <SectionIntro eyebrow={t("handover.eyebrow")} title={t("handover.title")} lead={t("handover.lead")} />
        <HandoverPicture />
      </Section>

      <Section id="what-you-get">
        <SectionIntro eyebrow={t("points.eyebrow")} title={t("points.title")} lead={t("points.lead")} />
        <ul role="list" className="flex flex-col divide-y divide-line border-y border-line">
          {POINTS.map((p, i) => (
            <li key={p.id} className="grid gap-3 py-7 sm:grid-cols-[4rem_minmax(0,18rem)_minmax(0,1fr)] sm:gap-8 sm:py-9">
              <span className="font-mono text-body-sm tabular-nums text-text-faint">0{i + 1}</span>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-display text-card-title">{t(`points.items.${p.id}.title`)}</h3>
                {p.plan === "pro" ? <ProTag /> : <Tag variant="ok">Free</Tag>}
              </div>
              <p className="text-body text-muted-foreground text-pretty">{t(`points.items.${p.id}.body`)}</p>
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

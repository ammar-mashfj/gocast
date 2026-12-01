import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ds/Button"
import { ProTag, Tag } from "@/components/ds/Tag"
import { TrustCues } from "@/components/common/TrustCues"
import { Section, SectionIntro } from "@/components/homepage/Section"
import { BrowserInputPicture, EncoderFieldsPicture, MixCrate } from "@/components/use-cases/djs/DjPictures"
import { DjDeckDemo } from "@/components/use-cases/djs/DjDeckDemo"
import { getLocale, getTranslations } from "next-intl/server"
import { UseCaseFaq, faqJsonLd, faqsFromMessages } from "@/components/use-cases/UseCaseFaq"
import { UseCaseMessages } from "@/components/use-cases/UseCaseMessages"
import { env } from "@/lib/env"
import { isLocale, localeHref } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"

/**
 * /for/djs — the second audience page (docs/USE-CASE-PAGES-PLAN.md).
 *
 * Shaped differently from /for/churches on purpose: a centred hero over a
 * full-width deck, then a two-way split (browser vs DJ software) where the
 * church page has a run-sheet, then the crate of mixes, then a licensing
 * note the plan requires.
 *
 * Checked against the product (2026-11-23): the studio opens its input in
 * stereo with echo cancellation, noise suppression and AGC off
 * (lib/mic.ts), so a mixer goes out clean; listeners get 128 kbps stereo
 * (station.blade.php); the studio and Mixxx both send track titles; the
 * encoder is Pro (harbor auth `canUseEncoder`); uploads take 300 MB per
 * file (StoreTrackRequest). Traktor is deliberately not named: its Icecast
 * output is unverified against our ingest. Never mention the Free idle
 * check — it is off on prod.
 *
 * The copy is in messages/<locale>.json under `For.djs` (lib/i18n.ts);
 * this file keeps the structure: plan tags, link targets.
 */

const PATH = "/for/djs"
const NS = "For.djs"

export async function generateMetadata({ params }: PageProps<"/[locale]/for/djs">): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: NS })
  return pageMetadata({ title: t("meta.title"), description: t("meta.description"), path: PATH, locale })
}

/** The questions, in order; `href` is the help article the answer ends on. */
const FAQ_ITEMS = [
  { key: "noSoftware", href: "/help/go-live-from-your-browser" },
  { key: "serato" },
  { key: "mixxx", href: "/help/broadcast-from-butt-or-mixxx" },
  { key: "quality" },
  { key: "oldMixes", href: "/help/upload-your-music" },
  { key: "licence" },
  { key: "listeners", href: "/help/free-and-pro" },
] as const

export default async function DjsPage() {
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
    <UseCaseMessages page="djs">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero: centred, with the deck running the full measure under it. */}
      <section>
        <div className="mx-auto flex w-full max-w-page flex-col items-center gap-10 px-gutter pt-10 pb-14 text-center sm:pt-16 sm:pb-20 lg:gap-14 lg:pt-20 lg:pb-24">
          <div className="flex flex-col items-center gap-6">
            <nav aria-label={t("breadcrumbLabel")} className="eyebrow text-text-faint">
              <Link href={localeHref(lang, "/")} className="text-text-faint no-underline hover:text-foreground">
                GoCast
              </Link>
              <span aria-hidden className="px-2">/</span>
              <span aria-current="page">{t("breadcrumb")}</span>
            </nav>
            <h1 className="max-w-[14em] font-display text-marquee text-balance">{t("hero.title")}</h1>
            <p className="max-w-[36em] text-standfirst text-muted-foreground text-pretty">{t("hero.lead")}</p>
            <div className="flex w-full flex-col items-center gap-4">
              <Button asChild size="xl" className="w-full sm:w-auto">
                <Link href="/auth/register" className="no-underline">
                  {t("cta")}
                </Link>
              </Button>
              <TrustCues />
            </div>
          </div>
          <DjDeckDemo />
        </div>
      </section>

      <Section id="two-ways">
        <SectionIntro split eyebrow={t("ways.eyebrow")} title={t("ways.title")} lead={t("ways.lead")} />
        <div className="grid gap-3 lg:grid-cols-2 lg:gap-4">
          <article className="flex flex-col gap-5 rounded-card bg-card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="eyebrow text-text-faint">{t("ways.browser.label")}</span>
              <Tag variant="ok">Free</Tag>
            </div>
            <BrowserInputPicture />
            <h3 className="font-display text-card-title">{t("ways.browser.title")}</h3>
            <p className="text-body text-muted-foreground text-pretty">{t("ways.browser.body")}</p>
          </article>
          <article className="flex flex-col gap-5 rounded-card bg-card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="eyebrow text-text-faint">{t("ways.encoder.label")}</span>
              <ProTag />
            </div>
            <EncoderFieldsPicture />
            <h3 className="font-display text-card-title">{t("ways.encoder.title")}</h3>
            <p className="text-body text-muted-foreground text-pretty">{t("ways.encoder.body")}</p>
          </article>
        </div>
      </Section>

      <Section id="mixes">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2.5">
              <span className="eyebrow text-text-faint">{t("mixes.eyebrow")}</span>
              <ProTag />
            </div>
            <h2 className="font-display text-section text-balance">{t("mixes.title")}</h2>
            <p className="text-section-lead text-muted-foreground text-pretty">{t("mixes.lead")}</p>
            <Link href={localeHref(lang, "/help/schedule-playlists-by-time")} className="text-body font-semibold text-foreground">
              {t("mixes.link")}
            </Link>
          </div>
          <MixCrate />
        </div>
      </Section>

      <Section id="licensing" tone="card">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="flex flex-col gap-3.5">
            <span className="eyebrow text-text-faint">{t("licensing.eyebrow")}</span>
            <h2 className="font-display text-section text-balance">{t("licensing.title")}</h2>
          </div>
          <div className="flex flex-col gap-4 text-section-lead text-muted-foreground text-pretty">
            <p>{t("licensing.p1")}</p>
            <p>{t("licensing.p2")}</p>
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
              {t("cta")}
            </Link>
          </Button>
        </div>
      </section>
    </UseCaseMessages>
  )
}

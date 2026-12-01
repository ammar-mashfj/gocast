import type { Metadata } from "next"
import Link from "next/link"
import { getLocale, getTranslations } from "next-intl/server"
import { Button } from "@/components/ds/Button"
import { ProTag, Tag } from "@/components/ds/Tag"
import { TrustCues } from "@/components/common/TrustCues"
import { Section, SectionIntro } from "@/components/homepage/Section"
import { AiStationDemo } from "@/components/use-cases/ai/AiStationDemo"
import { ShuffleDeck } from "@/components/use-cases/ai/ShuffleDeck"
import { UseCaseFaq, faqJsonLd, faqsFromMessages } from "@/components/use-cases/UseCaseFaq"
import { UseCaseMessages } from "@/components/use-cases/UseCaseMessages"
import { env } from "@/lib/env"
import { isLocale, localeHref } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"

/**
 * /for/ai-radio — the eighth audience page (docs/USE-CASE-PAGES-PLAN.md):
 * stations of AI-made music or shows, running 24/7 on AutoDJ.
 *
 * Its own shape: a levelling demo in the hero, the shuffle deck as the
 * centrepiece, and three numbered steps from generator to listener.
 *
 * Checked 2026-11-23: shuffle plays every track once per pass and the new
 * deck never opens on the track that just played (AutoDjScheduler::deal,
 * $avoidHead); uploads are measured (EBU R128) and levelled to -14 LUFS when
 * LIQUIDSOAP_APPLY_AMPLIFY is on — the default; prod's value NOT confirmed
 * (no access to prod env), so check it before shipping; 300 MB a file, 3 GB
 * library; Terms §4 forbid impersonating a person, so no cloned voices of
 * real people. There is no public upload API (logged as a product gap). The
 * page never names AI generators or states their terms: those change.
 *
 * The copy is in messages/<locale>.json under `For.ai-radio` (lib/i18n.ts);
 * this file keeps the structure: step numbers, link targets.
 */

const PATH = "/for/ai-radio"
const NS = "For.ai-radio"

export async function generateMetadata({ params }: PageProps<"/[locale]/for/ai-radio">): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: NS })
  return pageMetadata({ title: t("meta.title"), description: t("meta.description"), path: PATH, locale })
}

/** The three steps; their copy is `steps.items.<id>`. */
const STEPS = [
  { id: "make", n: "01" },
  { id: "drop", n: "02" },
  { id: "leave", n: "03" },
] as const

/** The questions, in order; `href` is the help article the answer ends on. */
const FAQ_ITEMS = [
  { key: "allowed" },
  { key: "volumes" },
  { key: "repeats", href: "/help/playlists-and-the-rotation" },
  { key: "voice" },
  { key: "howMany", href: "/help/upload-your-music" },
  { key: "free", href: "/help/free-and-pro" },
] as const

export default async function AiRadioPage() {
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
    <UseCaseMessages page="ai-radio">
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
            <div className="flex items-center gap-2.5">
              <ProTag />
              <span className="eyebrow text-text-faint">{t("hero.badge")}</span>
            </div>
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
              <Link href="#deck" className="text-body font-semibold text-muted-foreground no-underline hover:text-foreground">
                {t("hero.secondary")}
              </Link>
            </div>
            <TrustCues className="justify-start!" />
          </div>
          <div className="flex min-w-0 justify-center lg:justify-end">
            <AiStationDemo />
          </div>
        </div>
      </section>

      <Section id="deck">
        <SectionIntro split eyebrow={t("deck.eyebrow")} title={t("deck.title")} lead={t("deck.lead")} />
        <ShuffleDeck />
      </Section>

      <Section id="steps">
        <SectionIntro eyebrow={t("steps.eyebrow")} title={t("steps.title")} lead={t("steps.lead")} />
        <ol role="list" className="grid gap-3 lg:grid-cols-3 lg:gap-4">
          {STEPS.map((s) => (
            <li key={s.n} className="flex flex-col gap-4 rounded-card border border-line p-6">
              <span className="font-display text-[3.5rem] leading-none font-extrabold tracking-[-0.04em] text-on-air-text">{s.n}</span>
              <h3 className="font-display text-card-title">{t(`steps.items.${s.id}.title`)}</h3>
              <p className="text-body text-muted-foreground text-pretty">{t(`steps.items.${s.id}.body`)}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="rights" tone="card">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="flex flex-col gap-3.5">
            <div className="flex items-center gap-2.5">
              <span className="eyebrow text-text-faint">{t("rights.eyebrow")}</span>
              <Tag>{t("rights.tag")}</Tag>
            </div>
            <h2 className="font-display text-section text-balance">{t("rights.title")}</h2>
          </div>
          <div className="flex flex-col gap-4 text-section-lead text-muted-foreground text-pretty">
            <p>{t("rights.body1")}</p>
            <p>{t("rights.body2")}</p>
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
              Start your AI station
            </Link>
          </Button>
        </div>
      </section>
    </UseCaseMessages>
  )
}

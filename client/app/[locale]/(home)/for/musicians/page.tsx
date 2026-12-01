import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ds/Button"
import { ProTag, Tag } from "@/components/ds/Tag"
import { TrustCues } from "@/components/common/TrustCues"
import { Section, SectionIntro } from "@/components/homepage/Section"
import { CatalogueDemo } from "@/components/use-cases/musicians/CatalogueDemo"
import {
  CataloguePlaylistsPicture,
  CountriesPicture,
  PremiereQueuePicture,
} from "@/components/use-cases/musicians/MusicianPictures"
import { getLocale, getTranslations } from "next-intl/server"
import { UseCaseFaq, faqJsonLd, faqsFromMessages } from "@/components/use-cases/UseCaseFaq"
import { UseCaseMessages } from "@/components/use-cases/UseCaseMessages"
import { cn } from "@/lib/utils"
import { env } from "@/lib/env"
import { isLocale, localeHref } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"

/**
 * /for/musicians — the fourth audience page (docs/USE-CASE-PAGES-PLAN.md):
 * artists and small labels running a station of their own catalogue.
 *
 * Its own shape: an album-sleeve hero, then three alternating rows (premiere
 * night, the catalogue always on, where listeners are) instead of a single
 * centrepiece, then a rights note.
 *
 * Checked 2026-11-23: uploads read title and artist from the file's tags
 * (TrackImporter CopyTagsToComments, fixed 93a5f4a; ~70% of prod tracks carry
 * an artist) and titles can be edited (PATCH /tracks/{id}); formats MP3, M4A,
 * AAC, FLAC, OGG, WAV, 300 MB a file, 3 GB library; playlists play in order or
 * shuffled (every track once per pass); the studio's "Hold to talk" and file
 * queue are Free. One station per account, so a label's artists are
 * playlists. GoCast keeps no per-track cover art — never imply it. The plan's
 * "no licensing problem" is softened on purpose: a songwriter who signed
 * performing rights to a collecting society may still need its licence.
 *
 * The copy is in messages/<locale>.json under `For.musicians` (lib/i18n.ts);
 * this file keeps the structure: plan tags, pictures, link targets.
 */

const PATH = "/for/musicians"
const NS = "For.musicians"

export async function generateMetadata({ params }: PageProps<"/[locale]/for/musicians">): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: NS })
  return pageMetadata({ title: t("meta.title"), description: t("meta.description"), path: PATH, locale })
}

/** The questions, in order; `href` is the help article the answer ends on. */
const FAQ_ITEMS = [
  { key: "licence" },
  { key: "premiere", href: "/help/using-the-studio" },
  { key: "titles", href: "/help/upload-your-music" },
  { key: "howMuch" },
  { key: "label", href: "/help/schedule-playlists-by-time" },
  { key: "download" },
] as const

/** The three rows; each one's copy is `For.musicians.rows.<id>.{eyebrow,title,body}`. */
const ROWS = [
  { id: "premiere", plan: "free" as const, picture: <PremiereQueuePicture /> },
  { id: "catalogue", plan: "pro" as const, picture: <CataloguePlaylistsPicture /> },
  { id: "listeners", plan: "pro" as const, picture: <CountriesPicture /> },
]

export default async function MusiciansPage() {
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
    <UseCaseMessages page="musicians">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero: the pitch, then the sleeve, big. */}
      <section>
        <div className="mx-auto grid w-full max-w-page grid-cols-[minmax(0,1fr)] items-center gap-12 px-gutter pt-10 pb-14 sm:pt-16 sm:pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-20 lg:pt-20 lg:pb-28">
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
              <Link href="#premiere" className="text-body font-semibold text-muted-foreground no-underline hover:text-foreground">
                {t("hero.secondary")}
              </Link>
            </div>
            <TrustCues className="justify-start!" />
          </div>
          <div className="flex min-w-0 justify-center lg:justify-end">
            <CatalogueDemo />
          </div>
        </div>
      </section>

      {/* Three alternating rows: the picture swaps sides each time. */}
      {ROWS.map((r, i) => (
        <Section key={r.id} id={r.id}>
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className={cn("flex min-w-0 flex-col gap-4", i % 2 === 1 && "lg:order-2")}>
              <div className="flex items-center gap-2.5">
                <span className="eyebrow text-text-faint">{t(`rows.${r.id}.eyebrow`)}</span>
                {r.plan === "pro" ? <ProTag /> : <Tag variant="ok">Free</Tag>}
              </div>
              <h2 className="font-display text-section text-balance">{t(`rows.${r.id}.title`)}</h2>
              <p className="text-section-lead text-muted-foreground text-pretty">{t(`rows.${r.id}.body`)}</p>
            </div>
            <div className={cn("min-w-0", i % 2 === 1 && "lg:order-1")}>{r.picture}</div>
          </div>
        </Section>
      ))}

      <Section id="rights" tone="card">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="flex flex-col gap-3.5">
            <span className="eyebrow text-text-faint">{t("rights.eyebrow")}</span>
            <h2 className="font-display text-section text-balance">{t("rights.title")}</h2>
          </div>
          <div className="flex flex-col gap-4 text-section-lead text-muted-foreground text-pretty">
            <p>{t("rights.p1")}</p>
            <p>{t("rights.p2")}</p>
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

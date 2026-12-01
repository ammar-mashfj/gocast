import type { Metadata } from "next"
import Link from "next/link"
import { IconCheck, IconChartBar, IconMicrophone, IconNews, IconCalendarEvent } from "@tabler/icons-react"
import { getLocale, getTranslations } from "next-intl/server"
import { Button } from "@/components/ds/Button"
import { ProTag, Tag } from "@/components/ds/Tag"
import { TrustCues } from "@/components/common/TrustCues"
import { Section, SectionIntro } from "@/components/homepage/Section"
import { RundownDemo } from "@/components/use-cases/student/RundownDemo"
import { UseCaseFaq, faqJsonLd, faqsFromMessages } from "@/components/use-cases/UseCaseFaq"
import { UseCaseMessages } from "@/components/use-cases/UseCaseMessages"
import { env } from "@/lib/env"
import { isLocale, localeHref } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"

/**
 * /for/student-radio — the seventh audience page (docs/USE-CASE-PAGES-PLAN.md):
 * school and university stations, student news included.
 *
 * Its own shape: a running-order hero, a skills grid (what students learn —
 * the teacher's reason to say yes), a "before students go on air" checklist,
 * and a Free/Pro table instead of tagged cards.
 *
 * Checked 2026-11-23 against the Terms: users must be 13 or older (§3), and
 * every station is public with no private or unlisted mode, and may be
 * listed in the directory and featured (§4). Both are stated plainly, with a
 * teacher holding the account. One login per station (no presenter
 * accounts). The school-network answer only promises what the studio does:
 * it checks the connection before going live. Never mention the Free idle
 * check (off on prod).
 *
 * The copy is in messages/<locale>.json under `For.student-radio`
 * (lib/i18n.ts); this file keeps the structure: icons, plan ticks, link targets.
 */

const PATH = "/for/student-radio"
const NS = "For.student-radio"

export async function generateMetadata({ params }: PageProps<"/[locale]/for/student-radio">): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: NS })
  return pageMetadata({ title: t("meta.title"), description: t("meta.description"), path: PATH, locale })
}

const SKILLS = [
  { id: "presenting", icon: IconMicrophone },
  { id: "reporting", icon: IconNews },
  { id: "producing", icon: IconCalendarEvent },
  { id: "audience", icon: IconChartBar },
] as const

/** The teacher's checklist; its copy is `before.items.<id>`. */
const CHECKLIST = ["teacher", "public", "names", "login"] as const

/** The plan table's rows; `listeners` shows the two caps instead of ticks. */
const PLANS = [
  { id: "live", free: true, pro: true },
  { id: "studio", free: true, pro: true },
  { id: "link", free: true, pro: true },
  { id: "listeners", free: true, pro: true },
  { id: "autodj", free: false, pro: true },
  { id: "schedule", free: false, pro: true },
  { id: "embed", free: false, pro: true },
  { id: "countries", free: false, pro: true },
] as const

/** The questions, in order; `href` is the help article the answer ends on. */
const FAQ_ITEMS = [
  { key: "students" },
  { key: "private" },
  { key: "equipment", href: "/help/go-live-from-your-browser" },
  { key: "network" },
  { key: "music" },
  { key: "free", href: "/help/free-and-pro" },
] as const

export default async function StudentRadioPage() {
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
    <UseCaseMessages page="student-radio">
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
              <Link href="#before" className="text-body font-semibold text-muted-foreground no-underline hover:text-foreground">
                {t("hero.secondary")}
              </Link>
            </div>
            <TrustCues className="justify-start!" />
          </div>
          <div className="flex min-w-0 justify-center lg:justify-end">
            <RundownDemo />
          </div>
        </div>
      </section>

      <Section id="skills">
        <SectionIntro split eyebrow={t("skills.eyebrow")} title={t("skills.title")} lead={t("skills.lead")} />
        <ul role="list" className="grid gap-px overflow-hidden rounded-card bg-line sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((s) => (
            <li key={s.id} className="flex flex-col gap-3 bg-card p-6">
              <s.icon size={26} aria-hidden className="text-on-air-text" />
              <h3 className="font-display text-card-title">{t(`skills.items.${s.id}.title`)}</h3>
              <p className="text-body text-muted-foreground text-pretty">{t(`skills.items.${s.id}.body`)}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="before" tone="card">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="flex flex-col gap-3.5">
            <span className="eyebrow text-text-faint">{t("before.eyebrow")}</span>
            <h2 className="font-display text-section text-balance">{t("before.title")}</h2>
            <p className="text-section-lead text-muted-foreground text-pretty">{t("before.lead")}</p>
          </div>
          <ol role="list" className="flex flex-col gap-3">
            {CHECKLIST.map((id, i) => (
              <li key={id} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-4 rounded-item bg-background p-4.5">
                <span className="flex size-8 items-center justify-center rounded-full bg-ok/15 text-ok">
                  <IconCheck size={16} stroke={3} aria-label={t("before.step", { n: i + 1 })} />
                </span>
                <span className="self-center text-body text-pretty">{t(`before.items.${id}`)}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="plans">
        <SectionIntro eyebrow={t("plans.eyebrow")} title={t("plans.title")} lead={t("plans.lead")} />
        <div className="overflow-hidden rounded-card bg-card">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="p-4 sm:px-6">
                  <span className="sr-only">{t("plans.feature")}</span>
                </th>
                <th scope="col" className="w-20 p-4 text-center sm:w-28">
                  <Tag variant="ok">Free</Tag>
                </th>
                <th scope="col" className="w-20 p-4 text-center sm:w-28">
                  <ProTag />
                </th>
              </tr>
            </thead>
            <tbody>
              {PLANS.map((p) => (
                <tr key={p.id} className="border-b border-line last:border-0">
                  <th scope="row" className="p-4 text-body font-normal text-pretty sm:px-6">
                    {t(`plans.rows.${p.id}`)}
                  </th>
                  {p.id === "listeners" ? (
                    <>
                      <td className="p-4 text-center font-mono text-body-sm tabular-nums">{t("plans.freeListeners")}</td>
                      <td className="p-4 text-center font-mono text-body-sm tabular-nums">{t("plans.proListeners")}</td>
                    </>
                  ) : (
                    [p.free, p.pro].map((on, k) => (
                      <td key={k} className="p-4 text-center">
                        {on ? (
                          <IconCheck size={18} stroke={3} className="mx-auto text-ok" aria-label={t("plans.included")} />
                        ) : (
                          <span className="text-text-faint" aria-label={t("plans.notIncluded")}>
                            —
                          </span>
                        )}
                      </td>
                    ))
                  )}
                </tr>
              ))}
            </tbody>
          </table>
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

import { getTranslations } from "next-intl/server"
import { isLifetime } from "@/lib/billing-catalog"
import { getCatalog } from "@/lib/billing-server"
import { PricingPlans } from "./PricingPlans"
import { Section, SectionIntro } from "./Section"

/**
 * Free, Pro and Custom, with Pro's terms on a switch. The terms are the
 * catalog's paid ones, shortest first; lifetime is never listed here, it is a
 * dashboard-only offer switched on and off by hand.
 */
export default async function PricingSection({ isAuthed }: { isAuthed: boolean }) {
  const t = await getTranslations("Pricing")
  const catalog = await getCatalog()
  const terms = (catalog ?? [])
    .filter((p) => p.plan?.slug !== "free" && !isLifetime(p) && p.duration.unit === "month" && p.duration.count)
    .sort((a, b) => (a.duration.count ?? 0) - (b.duration.count ?? 0))

  return (
    <Section id="pricing">
      <PricingPlans
        terms={terms}
        isAuthed={isAuthed}
        intro={
          <SectionIntro
            eyebrow={t("eyebrow")}
            title={t("title")}
            lead={t.rich("lead", { sm: (c) => <span className="hidden sm:inline">{c}</span> })}
          />
        }
      />
      <p className="text-center font-mono text-caption text-text-faint lg:text-left">
        {/* The date is copy, not a computed value: each language spells it in its messages. */}
        {t("lastUpdated", { date: t("lastUpdatedDate") })}
      </p>
    </Section>
  )
}

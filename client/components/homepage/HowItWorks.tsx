import { useTranslations } from "next-intl"
import { HowItWorksSteps } from "./HowItWorksSteps"
import { Section, SectionIntro } from "./Section"

export default function HowItWorks() {
  const t = useTranslations("HowItWorks")
  return (
    <Section id="features">
      <SectionIntro
        eyebrow={t("eyebrow")}
        title={t("title")}
        lead={t("lead")}
        split
      />
      <HowItWorksSteps />
    </Section>
  )
}

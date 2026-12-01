import { useTranslations } from "next-intl"
import { Section, SectionIntro } from "./Section"
import { StudioDemo } from "./StudioDemo"

/*
 * Nothing here may imply the browser session is disposable: a refresh drops
 * the socket and takes the station off air.
 */

/** The studio, to play with: hold the pad, drag the running order. */
export default function StudioSection() {
  const t = useTranslations("Studio.section")
  return (
    <Section id="studio">
      <SectionIntro
        split
        eyebrow={t("eyebrow")}
        tag={<span className="rounded-tag bg-foreground px-1.5 py-0.75 eyebrow-sm text-background">Free</span>}
        title={t("title")}
        lead={
          <>
            {t("lead")}
            <span className="hidden lg:inline"> {t("leadTry")}</span>
          </>
        }
      />
      <StudioDemo />
    </Section>
  )
}

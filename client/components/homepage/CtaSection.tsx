import Link from "next/link"
import { useTranslations } from "next-intl"
import { Button } from "@/components/ds/Button"
import { TrustCues } from "@/components/common/TrustCues"

interface CtaSectionProps {
  isAuthed?: boolean
}

export default function CtaSection({ isAuthed = false }: CtaSectionProps) {
  const t = useTranslations("Cta")
  return (
    <section className="border-t border-line">
      <div className="mx-auto flex w-full max-w-page flex-col items-center gap-6 px-gutter py-16 text-center sm:py-24 lg:py-32">
        <h2 className="font-display text-marquee text-balance">
          {isAuthed ? t("titleAuthed") : t("title")}
        </h2>
        <p className="text-standfirst text-muted-foreground">
          {isAuthed ? t("leadAuthed") : t("lead")}
        </p>
        <Button asChild size="xl" className="w-full sm:w-auto">
          <Link href={isAuthed ? "/dashboard" : "/auth/register"} className="no-underline">
            {isAuthed ? t("ctaAuthed") : t("cta")}
          </Link>
        </Button>
        {!isAuthed && <TrustCues />}
      </div>
    </section>
  )
}

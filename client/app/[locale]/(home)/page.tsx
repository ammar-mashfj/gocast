import type { Metadata } from "next";
import { isLocale, languageAlternates, localeHref } from "@/lib/i18n";
import { isAuthenticated } from "@/lib/session";
import HeroSection from "@/components/homepage/heroSection/HeroSection";
import HearOneNow from "@/components/homepage/heroSection/HearOneNow";
import HowItWorks from "@/components/homepage/HowItWorks";
import StudioSection from "@/components/homepage/StudioSection";
import ProgrammeSection from "@/components/homepage/ProgrammeSection";
import UseCases from "@/components/homepage/UseCases";
import ListenerLibrary from "@/components/homepage/ListenerLibrary";
import PricingSection from "@/components/homepage/PricingSection";
import CtaSection from "@/components/homepage/CtaSection";

// Pin the homepage canonical explicitly so it survives any trailing-slash
// or query-string variant that scrapers or analytics URL builders invent.
// Each language is its own canonical, and lists the others as hreflang
// alternates. Title + description + OG come from app/[locale]/layout.tsx.
export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    alternates: { canonical: localeHref(locale, "/"), languages: languageAlternates("/") },
  };
}

/**
 * See the handover, hear it, see the desk, see the week, pay nothing. Each section after the
 * hero shows one screen of the product doing the thing the copy claims;
 * the Pro extras sit inside the AutoDJ section rather than as a checklist
 * of their own, and pricing closes the argument.
 */
export default async function Home() {
  const isAuthed = await isAuthenticated();

  return (
    <>
      <HeroSection isAuthed={isAuthed} />
      <HearOneNow />
      <HowItWorks />
      <StudioSection />
      <ProgrammeSection />
      <UseCases />
      <ListenerLibrary />
      <PricingSection isAuthed={isAuthed} />
      <CtaSection isAuthed={isAuthed} />
    </>
  );
}

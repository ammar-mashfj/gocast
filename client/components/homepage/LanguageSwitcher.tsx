"use client"

import { usePathname } from "next/navigation"
import { useLocale, useTranslations } from "next-intl"
import { DEFAULT_LOCALE, LOCALES, isLocale, isTranslated, localeHref, type Locale } from "@/lib/i18n"

// Each language named in itself, so a reader finds theirs whatever page they are on.
const NAMES: Record<Locale, string> = {
  en: "English",
  es: "Español",
}

const LINK = "text-sm leading-normal font-medium text-foreground no-underline transition-colors hover:text-muted-foreground"
// Same type as LINK, in the footer's faint ink: the current language and any the page lacks.
const MUTED = "text-sm leading-normal font-medium text-text-faint"

/**
 * The footer's language links: the same page in each language. The current
 * one is marked, not linked; a language the page has no translation in is
 * shown muted rather than linked, since its link would be the English page.
 */
export default function LanguageSwitcher() {
  const t = useTranslations("Footer")
  const rawLocale = useLocale()
  const current = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
  const pathname = usePathname() || "/"
  // The unprefixed path: "/es/blog" -> "/blog", "/es" -> "/".
  const prefixed = pathname.match(/^\/([^/]+)(\/.*)?$/)
  const path = prefixed && isLocale(prefixed[1]) ? prefixed[2] || "/" : pathname

  return (
    <div role="group" aria-label={t("language")} className="flex items-center gap-4">
      {LOCALES.map((l) =>
        l === current ? (
          <span key={l} lang={l} aria-current="page" className={MUTED}>
            {NAMES[l]}
          </span>
        ) : isTranslated(l, path) ? (
          <a key={l} href={localeHref(l, path)} lang={l} hrefLang={l} className={LINK}>
            {NAMES[l]}
          </a>
        ) : (
          <span key={l} lang={l} className={MUTED}>
            {NAMES[l]}
          </span>
        ),
      )}
    </div>
  )
}

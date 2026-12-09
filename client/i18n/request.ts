import { locale as rootLocale } from "next/root-params"
import { getRequestConfig } from "next-intl/server"
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n"

/**
 * next-intl's per-request config. The language is the `[locale]` root
 * param (app/[locale]/layout.tsx is a root layout; `experimental.rootParams`
 * in next.config.ts). Outside app/[locale] there is no such param and
 * nothing asks for translations, so the fallback is English.
 */
export default getRequestConfig(async ({ locale: explicit }) => {
  const requested = explicit ?? (await rootLocale())
  const locale = isLocale(requested) ? requested : DEFAULT_LOCALE
  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  }
})

import { getLocale, getTranslations } from "next-intl/server"
import { NotFoundView, notFoundMetadata } from "@/components/common/NotFoundView"
import { DEFAULT_LOCALE, isLocale, localeHref } from "@/lib/i18n"

export const metadata = notFoundMetadata

/** The public site's 404, in the page's language (`/es/…` → Spanish). */
export default async function NotFound() {
  const raw = await getLocale()
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE
  const t = await getTranslations("NotFound")
  return (
    <NotFoundView
      copy={{ title: t("title"), body: t("body"), back: t("back") }}
      home={localeHref(locale, "/")}
    />
  )
}

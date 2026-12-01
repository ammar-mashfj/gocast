import { notFound } from "next/navigation"
import { DEFAULT_LOCALE } from "@/lib/i18n"

/**
 * For public pages that stay English (lib/i18n.ts): `/es/terms` 404s rather
 * than serving English copy under a Spanish URL. Used as those routes'
 * layout.tsx. The legal pages are English on purpose: a translated contract
 * is a second contract.
 */
export default async function EnglishOnlyLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (locale !== DEFAULT_LOCALE) notFound()
  return children
}

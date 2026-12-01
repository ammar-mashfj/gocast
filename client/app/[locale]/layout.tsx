import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { NextIntlClientProvider } from "next-intl"
import { getMessages, getTranslations } from "next-intl/server"
import { RootDocument } from "@/components/common/RootDocument"
import { DEFAULT_OG_IMAGE } from "@/lib/seo"
import { LOCALES, OG_LOCALE, isLocale } from "@/lib/i18n"
import { rootMetadata, rootViewport } from "@/lib/rootMetadata"

/**
 * The public site's root layout, one per language (lib/i18n.ts).
 *
 * English is served from here too: the proxy rewrites `/blog` to `/en/blog`
 * internally, so the address bar keeps the unprefixed URL. Being the root
 * layout is what lets it set <html lang> from the route; see RootDocument for
 * why the rest of the app has root layouts of its own.
 */

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

// `/xyz` reaches this segment as locale "xyz": a 404, not a render.
export const dynamicParams = false

export const viewport = rootViewport

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return rootMetadata
  const t = await getTranslations({ locale, namespace: "Metadata" })
  const title = t("title")
  const description = t("description")
  return {
    ...rootMetadata,
    title: { default: title, template: "%s — GoCast" },
    description,
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "GoCast",
      locale: OG_LOCALE[locale],
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: { ...rootMetadata.twitter, title, description },
  }
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  // Everything but the audience pages' copy goes to the browser here; each
  // /for page hands down its own namespace (UseCaseMessages), so the
  // homepage doesn't ship ten pages of text it never shows.
  const messages = { ...(await getMessages()) }
  delete messages.For

  return (
    <RootDocument lang={locale}>
      <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
    </RootDocument>
  )
}

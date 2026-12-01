import { NextIntlClientProvider } from "next-intl"
import { getMessages } from "next-intl/server"

/**
 * Hands an audience page's own copy (`For.<page>` in messages/) to the
 * client components on it, the demos. app/[locale]/layout.tsx leaves the
 * `For` namespace out of what it sends the browser; server components read
 * it either way.
 */
export async function UseCaseMessages({ page, children }: { page: string; children: React.ReactNode }) {
  const { For: forPages, ...shared } = await getMessages()
  const own = (forPages as Record<string, unknown> | undefined)?.[page]
  return <NextIntlClientProvider messages={{ ...shared, For: { [page]: own } }}>{children}</NextIntlClientProvider>
}

import Link from "next/link"
import { getLocale, getTranslations } from "next-intl/server"
import { DEFAULT_LOCALE, isLocale, localeHref } from "@/lib/i18n"
import { getSession } from "@/lib/session"
import { Button } from "@/components/ds/Button"
import { Wordmark } from "@/components/homepage/Wordmark"
import MobileMenu from "./MobileMenu"
import UserMenu from "./UserMenu"

// Labels are in the "Nav" messages, keyed by id; hrefs are unprefixed paths.
const NAV_LINKS = [
  { id: "howItWorks", href: "/#features" },
  { id: "pricing", href: "/#pricing" },
  { id: "blog", href: "/blog" },
  { id: "help", href: "/help" },
] as const

/**
 * Shared by the homepage and the rest of the marketing site. Everything here
 * is a token, so it wears the design system on the homepage and the older
 * palette elsewhere without a branch. Sticky, because the homepage is long
 * and its anchors (How it works, Pricing) are the way around it.
 */
export default async function Navbar() {
  const session = await getSession()
  const user = session?.user ?? null
  const t = await getTranslations("Nav")
  const rawLocale = await getLocale()
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
  // Translated labels, and links that stay in this language where the page exists in it.
  const links = NAV_LINKS.map((link) => ({ label: t(link.id), href: localeHref(locale, link.href) }))

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-background">
      <nav className="mx-auto flex min-h-17 w-full max-w-page items-center justify-between gap-6 px-gutter py-2.5">
        <div className="flex items-center gap-10">
          <Link href={localeHref(locale, "/")} className="notranslate no-underline" translate="no" aria-label={t("home")}>
            <Wordmark />
          </Link>
          <div className="hidden items-center gap-7 md:flex">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-semibold text-muted-foreground no-underline transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          {user ? (
            <UserMenu name={user.name} />
          ) : (
            <div className="hidden items-center gap-4 md:flex">
              <Link
                href="/auth/login"
                className="text-sm font-semibold text-muted-foreground no-underline transition-colors hover:text-foreground"
              >
                {t("signIn")}
              </Link>
              <Button asChild size="md">
                <Link href="/auth/register" className="no-underline">{t("signUp")}</Link>
              </Button>
            </div>
          )}
          <MobileMenu links={links} authed={!!user} />
        </div>
      </nav>
    </header>
  )
}

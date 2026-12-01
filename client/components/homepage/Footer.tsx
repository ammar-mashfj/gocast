import Link from "next/link"
import { useLocale, useTranslations } from "next-intl"
import { IconBrandFacebook, IconBrandInstagram, IconBrandX } from "@tabler/icons-react"
import { Wordmark } from "@/components/homepage/Wordmark"
import { DEFAULT_LOCALE, isLocale, localeHref } from "@/lib/i18n"
import LanguageSwitcher from "./LanguageSwitcher"

/*
 * Grouped into labelled columns rather than two clusters pinned to the far
 * edges of the row. The old shape left the middle third empty and gave the
 * contact addresses nowhere to live except stacked under the nav links,
 * which is why a second address read as an afterthought.
 *
 * Headings and labels are in the "Footer" messages, keyed by id.
 */
const LINK_GROUPS: { id: string; links: { id: string; href: string }[] }[] = [
  {
    id: "explore",
    links: [
      { id: "help", href: "/help" },
      { id: "blog", href: "/blog" },
    ],
  },
  {
    id: "legal",
    links: [
      { id: "terms", href: "/terms" },
      { id: "privacy", href: "/privacy" },
    ],
  },
]

// The descriptor is the point of splitting the addresses at all — two bare
// mailboxes side by side just make the reader guess.
const CONTACTS = [
  { address: "hello@gocast.fm", id: "hello" },
  { address: "business@gocast.fm", id: "business" },
]

const SOCIALS = [
  { icon: IconBrandX, href: "https://x.com/gocastfm", label: "X" },
  { icon: IconBrandFacebook, href: "https://www.facebook.com/gocast.fm/", label: "Facebook" },
  { icon: IconBrandInstagram, href: "https://www.instagram.com/gocastfm/", label: "Instagram" },
]

const LINK = "text-sm leading-normal font-medium text-foreground no-underline transition-colors hover:text-muted-foreground"

export default function Footer() {
  const t = useTranslations("Footer")
  const rawLocale = useLocale()
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid w-full max-w-page gap-8 px-gutter pt-12 pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.5fr]">
        <div className="flex flex-col gap-3">
          <Wordmark />
          <p className="text-sm leading-normal font-medium text-muted-foreground">{t("tagline")}</p>
          {/* 40px tap targets around 18px icons; the negative margin keeps
              the first icon on the text's edge. */}
          <div className="-ml-2.75 flex items-center">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex size-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>
        </div>
        {LINK_GROUPS.map((group) => (
          <div key={group.id} className="flex flex-col gap-2.5">
            <span className="eyebrow pb-1 text-text-faint">{t(`groups.${group.id}`)}</span>
            {group.links.map((link) => (
              <Link key={link.id} href={localeHref(locale, link.href)} className={LINK}>
                {t(`links.${link.id}`)}
              </Link>
            ))}
          </div>
        ))}
        <div className="flex flex-col gap-2.5">
          <span className="eyebrow pb-1 text-text-faint">{t("contact")}</span>
          {CONTACTS.map(({ address, id }) => (
            <div key={address} className="flex flex-col gap-0.5">
              <a href={`mailto:${address}`} className={LINK}>
                {address}
              </a>
              <span className="text-body-sm text-text-faint">{t(`contacts.${id}`)}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-page flex-wrap items-center justify-between gap-x-6 gap-y-3 px-gutter pb-8">
        <span className="font-mono text-caption text-text-faint">© {new Date().getFullYear()} GoCast</span>
        <LanguageSwitcher />
      </div>
    </footer>
  )
}

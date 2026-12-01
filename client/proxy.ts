import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { DEFAULT_LOCALE, LOCALES, PUBLIC_SITE_SEGMENTS } from "@/lib/i18n"

const protectedRoutes = ["/dashboard"]
const authRoutes = ["/auth/login", "/auth/register"]

function isVerifiedUserCookie(value?: string): boolean {
  if (!value) return false

  try {
    const user = JSON.parse(decodeURIComponent(value))
    return Boolean(user?.email_verified_at)
  } catch {
    return false
  }
}

/**
 * The public site's language routing (lib/i18n.ts). The pages live in
 * app/[locale]; English is served without a prefix, so `/blog` is rewritten
 * to `/en/blog` internally and the address bar keeps `/blog`. `/en/…` itself
 * redirects to the unprefixed URL, so each English page has one address.
 * `/es/…` matches app/[locale] as it is.
 *
 * No language detection, on purpose: `/` is English for everyone, whatever
 * the browser's Accept-Language says. A redirect on that header would send
 * crawlers (which send none, or English) and people to different pages for
 * the same URL; the footer's language switch is how a visitor changes it.
 */
function localeRouting(request: NextRequest): NextResponse | null {
  const { pathname } = request.nextUrl
  const first = pathname.split("/")[1] ?? ""

  if (first === DEFAULT_LOCALE) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(DEFAULT_LOCALE.length + 1) || "/"
    return NextResponse.redirect(url, 308)
  }
  if ((LOCALES as readonly string[]).includes(first)) return null
  // Files in public/ share these folders (public/blog/*.webp, public/help/*)
  // and must be served as they are; no page slug has a file extension.
  if (/\.[a-z0-9]+$/i.test(pathname)) return null
  if ((PUBLIC_SITE_SEGMENTS as readonly string[]).includes(first)) {
    const url = request.nextUrl.clone()
    url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`
    return NextResponse.rewrite(url)
  }
  return null
}

export function proxy(request: NextRequest) {
  const localized = localeRouting(request)
  if (localized) return localized

  const { pathname } = request.nextUrl
  const token = request.cookies.get("token")?.value
  const isVerified = isVerifiedUserCookie(request.cookies.get("user")?.value)

  // `?expired=1` comes from a dashboard page whose API call came back 401: the
  // cookies are still here but the session behind them is gone. Bouncing that
  // to the dashboard would loop straight back to the same 401.
  const sessionExpired = request.nextUrl.searchParams.get("expired") === "1"

  if (authRoutes.some((route) => pathname.startsWith(route)) && token && isVerified && !sessionExpired) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  if (protectedRoutes.some((route) => pathname.startsWith(route)) && (!token || !isVerified)) {
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  // /embed is public by design and renders inside other people's pages; it
  // never needs the auth cookie read, and keeping it out of the matcher means
  // a future protected-route change cannot accidentally redirect an iframe
  // to the login page.
  matcher: ["/((?!api|embed|_next/static|_next/image|.*\\.png$|.*\\.svg$).*)"],
}

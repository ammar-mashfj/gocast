import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { IconArrowLeft } from "@tabler/icons-react"

export const notFoundMetadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
}

export type NotFoundCopy = { title: string; body: string; back: string }

export const NOT_FOUND_EN: NotFoundCopy = {
  title: "Page not found",
  body: "The page you’re looking for doesn’t exist or has been moved.",
  back: "Back to GoCast",
}

/**
 * The 404 screen. Each root layout's not-found.tsx renders it (inside that
 * layout), and app/global-not-found.tsx renders it for a URL no route
 * matches. There is no app/layout.tsx to hang a single one off (RootDocument).
 */
export function NotFoundView({
  copy = NOT_FOUND_EN,
  home = "/",
}: {
  /** The public site passes its language's copy; every other tree is English. */
  copy?: NotFoundCopy
  home?: string
} = {}) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center p-6">
      <Link href={home} className="mb-12">
        <Image src="/logo.svg" alt="GoCast" width={171} height={27} className="w-[100px] h-auto" />
      </Link>

      {/* Decorative "404" glyph — real heading is below so crawlers and
          screen readers get the actual page topic as the h1. */}
      <div
        aria-hidden="true"
        className="text-[120px] font-bold leading-none -tracking-wider text-muted-foreground/20 mb-2"
      >
        404
      </div>
      <h1 className="text-xl font-medium mb-2">{copy.title}</h1>
      <p className="text-sm text-muted-foreground mb-8 max-w-xs text-center">
        {copy.body}
      </p>
      <Link
        href={home}
        className="inline-flex items-center gap-2 bg-violet-full text-white px-6 py-3 rounded-lg text-sm font-medium no-underline shadow-[0_4px_20px_rgba(139,92,246,0.25)] hover:brightness-110 hover:shadow-[0_8px_30px_rgba(139,92,246,0.4)] transition-all"
      >
        <IconArrowLeft size={16} />
        {copy.back}
      </Link>
    </div>
  )
}

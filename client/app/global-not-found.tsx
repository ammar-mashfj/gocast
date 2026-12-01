import type { Metadata } from "next"
import { RootDocument } from "@/components/common/RootDocument"
import { NotFoundView, notFoundMetadata } from "@/components/common/NotFoundView"
import { rootMetadata } from "@/lib/rootMetadata"

/**
 * The 404 for a URL no route matches. It is its own document because there
 * is no app/layout.tsx to render it inside (see RootDocument); needs
 * `experimental.globalNotFound` in next.config.ts.
 */
export const metadata: Metadata = { ...rootMetadata, ...notFoundMetadata }

export default function GlobalNotFound() {
  return (
    <RootDocument>
      <NotFoundView />
    </RootDocument>
  )
}

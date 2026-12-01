import { RootDocument } from "@/components/common/RootDocument"
import { rootMetadata, rootViewport } from "@/lib/rootMetadata"

/** The embed player's root layout. There is no app/layout.tsx (see RootDocument). */
export const metadata = rootMetadata
export const viewport = rootViewport

export default function EmbedLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument>{children}</RootDocument>
}

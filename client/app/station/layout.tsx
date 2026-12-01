import { RootDocument } from "@/components/common/RootDocument"
import { rootMetadata, rootViewport } from "@/lib/rootMetadata"

/**
 * The player pages' root layout. There is no app/layout.tsx (see
 * RootDocument); the player page is English for now, whatever the station's
 * own language, so it sits outside app/[locale].
 */
export const metadata = rootMetadata
export const viewport = rootViewport

export default function StationLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument>{children}</RootDocument>
}

import type { Metadata, Viewport } from "next";
import { env } from "@/lib/env";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

/**
 * What every page inherits. There is no app/layout.tsx: the public site
 * (app/[locale]), the dashboard, the auth pages, the player page and the
 * embed each have their own root layout (see components/common/RootDocument),
 * and each one exports this, spread under its own overrides.
 */
export const SITE_TITLE = "GoCast — Start an Internet Radio Station in Your Browser";
export const SITE_DESCRIPTION = "Go live in 60 seconds, then let AutoDJ keep your station on air 24/7. Browser broadcasting, scheduled playlists and one shareable link — no servers, no downloads.";

export const rootMetadata: Metadata = {
  metadataBase: env.appUrl ? new URL(env.appUrl) : undefined,
  title: {
    default: SITE_TITLE,
    template: "%s — GoCast",
  },
  description: SITE_DESCRIPTION,
  applicationName: "GoCast",
  authors: [{ name: "GoCast" }],
  creator: "GoCast",
  publisher: "GoCast",
  keywords: [
    "internet radio",
    "live radio streaming",
    "browser broadcasting",
    "online radio station",
    "streaming platform",
    "Icecast",
    "live audio",
    "live audio platform",
    "free radio hosting",
  ],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    siteName: "GoCast",
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: "@gocastfm",
    creator: "@gocastfm",
    images: [DEFAULT_OG_IMAGE.url],
  },
  // No `alternates` here on purpose. Every page that does not set its own
  // inherits this object, so a canonical of "/" here told search engines
  // that /privacy and /terms were duplicates of the homepage. The homepage
  // pins its own.
};

export const rootViewport: Viewport = {
  themeColor: "#8b5cf6",
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};


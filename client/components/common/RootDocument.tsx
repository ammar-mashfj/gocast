import Script from "next/script";
import { Bricolage_Grotesque, IBM_Plex_Mono, IBM_Plex_Sans_Arabic, JetBrains_Mono, Onest } from "next/font/google";
import "@/app/globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { RouterBridge } from "@/components/common/RouterBridge";
import { LeaveNoticeToast } from "@/components/common/LeaveNoticeToast";
import { env } from "@/lib/env";
import { SITE_DESCRIPTION } from "@/lib/rootMetadata";

/* The three CSS variables below are what the rest of the app binds to, so
   changing a family here is the whole swap - no component or token touches it.
   `body` sets everything readable, `display` only headings, `mono` only the
   dashboard's keys and URLs.

   Tried so far:
     body:    Onest (active) | DM Sans | Albert Sans

   Shortlisted by eye in /font-lab, then separated on metrics: all three set
   within 1% of each other per character (~7.4px at 15px, near Inter's 7.6),
   which is why they all read as open. Onest wins on x-height (0.530 against
   0.510 and 0.500), so it holds apparent size at 16px where the other two
   would want 17px.
     display: Bricolage Grotesque (active) | Space Grotesk | Instrument Serif

   Two metrics decide the body face, and they pull against each other:
   x-height sets apparent size, per-character advance sets how open the text
   feels. Inter is the benchmark on both. Plus Jakarta Sans sits 1.8% under
   Inter's x-height and within 1.3% of its advance - Inter's readability with
   different shapes. Inter Tight was a mistake here: it matches the x-height
   but sets 10.4% tighter, which reads as crowded letters.
   Swap by changing the import above and the two constructors below. */
const body = Onest({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});
/* `opsz` is the axis that makes Bricolage a display face: without it every
   size renders from the 14px master, so a 30px heading is visibly heavier
   and wider than the design, which loads the font with opsz 12..96. The
   browser picks the optical size from the font size (font-optical-sizing:
   auto); nothing else has to change. */
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-display-face',
  display: 'swap',
});
/* Mono is only reached in the dashboard (stream keys, ingest URLs), so it
   loads on demand rather than preloading on every marketing page. */
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono-face',
  display: 'swap',
  preload: false,
});
/* The dashboard's mono (docs/DASHBOARD-DESIGN-SYSTEM-ROLLOUT.md): clocks,
   counters and status labels. globals.css points --font-mono-face at it only
   inside the dashboard, so marketing never downloads it. */
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plex-mono',
  display: 'swap',
  preload: false,
});
/* The dashboard's fallback for Arabic station names and track titles, which
   Bricolage has no glyphs for. Its unicode-range keeps the browser from
   downloading it until an Arabic character is actually on screen. */
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['500', '600', '700'],
  variable: '--font-plex-arabic',
  display: 'swap',
  preload: false,
});

const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${env.appUrl}/#organization`,
      name: "GoCast",
      url: env.appUrl,
      logo: `${env.appUrl}/logo.svg`,
      description: SITE_DESCRIPTION,
      sameAs: [
        "https://x.com/gocastfm",
        "https://www.facebook.com/gocast.fm/",
        "https://www.instagram.com/gocastfm/",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        email: "hello@gocast.fm",
        contactType: "customer support",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${env.appUrl}/#website`,
      url: env.appUrl,
      name: "GoCast",
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${env.appUrl}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${env.appUrl}/#software`,
      name: "GoCast",
      url: env.appUrl,
      operatingSystem: "Web",
      applicationCategory: "MultimediaApplication",
      description: "Live internet radio broadcasting platform that runs entirely in your browser.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
  ],
};

/**
 * The <html> and <body> every root layout renders.
 *
 * There is no app/layout.tsx. The public site's root layout is
 * app/[locale]/layout.tsx, because the root layout is the only place that
 * can set <html lang> and the language is a route param there; the
 * dashboard, auth, station and embed trees are English and each has its own
 * root layout. All of them render this, so fonts, analytics, the JSON-LD and
 * the toasters stay in one place.
 *
 * The cost of separate root layouts: a link from one tree to another (the
 * homepage to /auth/register, the dashboard to /help) is a full page load
 * rather than a client-side navigation.
 */
export function RootDocument({
  lang = "en",
  children,
}: Readonly<{
  lang?: string;
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={lang}
      className={cn(
        "dark h-full",
        "antialiased",
        "font-sans",
        body.variable,
        display.variable,
        mono.variable,
        plexMono.variable,
        plexArabic.variable,
      )}
    >
      {/* The rule only recognises <head> inside app/layout.tsx; this is the
          same root-layout <head>, rendered by every root layout. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {/*
        only load on production environment
      */}
        {process.env.NODE_ENV === "production" && (
          <Script defer src="https://cloud.umami.is/script.js" data-website-id="892346df-9d2f-4c40-b76b-442a74ee4557" strategy="afterInteractive" />
        )}
        {process.env.NODE_ENV === "production" && (
          <Script src="https://www.googletagmanager.com/gtag/js?id=G-44FJYHJWQR" strategy="afterInteractive" />
        )}
        {process.env.NODE_ENV === "production" && (
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-44FJYHJWQR');`}
          </Script>
        )}
        {process.env.NODE_ENV === "production" && (
          <Script id="ms-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "yohlpgd7l4");`}
          </Script>
        )}

      </head>
      <body className="min-h-full flex flex-col">
        {/* JSON-LD as a native <script> per the Next.js docs guide —
            (https://nextjs.org/docs/app/guides/json-ld). Lives in the body
            so it stays clear of head-injecting browser extensions that
            otherwise cause hydration mismatches.
            `\u003c` substitution closes the XSS hole that JSON.stringify
            doesn't cover (per the same guide). */}
        {process.env.NODE_ENV === "production" && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(ORG_JSON_LD).replace(/</g, "\\u003c"),
            }}
          />
        )}
        {children}
        {/* Bottom offsets read a variable so a page with a bottom bar (the
            dashboard's phone tab bar) can lift its toasts clear of it. */}
        <Toaster
          offset={{ bottom: "var(--toast-offset-bottom, 24px)" }}
          mobileOffset={{ bottom: "var(--toast-offset-bottom, 16px)" }}
        />
        <RouterBridge />
        <LeaveNoticeToast />
      </body>
    </html>
  );
}

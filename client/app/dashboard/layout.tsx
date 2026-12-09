import type { Metadata } from "next"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/dashboard/AppSidebar"
import { DashboardShell } from "@/components/dashboard/shell/DashboardShell"
import { BroadcastProvider } from "@/contexts/BroadcastContext"
import { AccountProvider, type Account } from "@/contexts/AccountContext"
import { StationProvider, type CurrentStation } from "@/contexts/StationContext"
import { StationStatusProvider } from "@/contexts/StationStatusContext"
import { ProCheckoutProvider } from "@/contexts/ProCheckoutContext"
import { RealtimeProvider } from "@/contexts/RealtimeContext"
import { IdleShowGuard } from "@/components/studio/IdleShowGuard"
import { apiFetch, redirectIfSessionExpired } from "@/lib/api-server"
import { getMyStation } from "@/lib/station-server"
import { User } from "@/interfaces/User"
import { RootDocument } from "@/components/common/RootDocument"
import { rootMetadata, rootViewport } from "@/lib/rootMetadata"

// For anything that fetches this page anyway. Not a complement to the
// robots.txt disallow for Google: a disallowed URL is never fetched, so this
// tag is never seen by a crawler that obeys robots.txt. Harmless here only
// because a signed-out visitor is redirected to /auth/login, which is
// crawlable and noindex itself.
export const metadata: Metadata = {
  ...rootMetadata,
  // Restates the root template: a layout's own title replaces its parent's,
  // so a plain string here would drop "— GoCast" from every page below it.
  title: { default: "Dashboard", template: "%s — GoCast" },
  robots: { index: false, follow: false },
}

// A root layout (there is no app/layout.tsx; see RootDocument).
export const viewport = rootViewport

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()
  const token = cookieStore.get("token")?.value
  const userCookie = cookieStore.get("user")?.value

  if (!token || !userCookie) {
    redirect("/auth/login")
  }

  const user: User = JSON.parse(decodeURIComponent(userCookie))

  // Unverified sessions must never see the dashboard shell. The login page
  // detects the dangling cookie on mount and auto-opens the verify modal —
  // that's the single recovery path for stale unverified sessions.
  if (!user.email_verified_at) {
    redirect("/auth/login")
  }

  // The cookie carries identity, not entitlements — it is written once at
  // login, so a plan read from it would still say "Free" for the rest of the
  // session after an upgrade. One request here, shared with every consumer
  // through AccountProvider, is what keeps the sidebar and the library screen
  // from disagreeing about what this account can do.
  //
  // A failure is not fatal. The plan only decides which upsell to paint; the
  // API enforces the real gate, so a dashboard with no upsell beats an error
  // page, and `usePlan()` returns null for "don't know" rather than "free".
  //
  // Resolved in parallel with the station below. These two are independent
  // and both sit in front of the first byte of every dashboard page, so
  // running them back to back would put two full API round-trips on the
  // critical path where one is enough.
  const [account, station] = await Promise.all([
    apiFetch<{ data: User }>("/user")
      .then(({ data }): Account => ({ id: String(data.id), email: data.email, plan: data.plan ?? null }))
      .catch((err): Account => {
        // Every dashboard route renders under here, the client-rendered studio
        // included, so this is the one place an expired session is caught for
        // all of them. The pages check too, since they render in parallel.
        redirectIfSessionExpired(err)
        console.error("[dashboard] account fetch failed:", err)
        return { id: String(user.id), email: user.email, plan: null }
      }),
    // The station's IDENTITY, for the chrome — see StationContext. Resolving
    // it here is what lets the header name the station without a fetch of its
    // own, and lets the sidebar link straight into it instead of bouncing
    // every click through /dashboard to look the slug up again.
    //
    // Same failure posture as the account: a dashboard whose breadcrumb says
    // less beats an error page, and every page under this one fetches the
    // station data it actually renders for itself.
    getMyStation()
      .then((s): CurrentStation | null =>
        s
          ? {
              slug: s.slug,
              name: s.name,
              artwork_url: s.artwork_url,
              genre: s.genre,
              description: s.description,
              timezone: s.timezone,
            }
          : null,
      )
      .catch((err) => {
        console.error("[dashboard] station lookup failed:", err)
        return null
      }),
  ])

  return (
    <RootDocument>
    {/* The socket is opened here, once, for everything under the dashboard.
        `user` comes from the cookie rather than the /user fetch beside it: the
        id is identity, it cannot change mid-session, and the channel must not
        wait on a request that is allowed to fail. */}
    <RealtimeProvider userId={user.id}>
      <BroadcastProvider>
        <AccountProvider account={account}>
          <StationProvider station={station}>
            {/* The Get Pro checkout, and the return from OxaPay's payment page. */}
            <ProCheckoutProvider>
              {/* Free live shows end after an hour with nobody at the desk;
                  here, not in the studio, so it follows the host around the
                  dashboard mid-show. See lib/idleShow.ts. */}
              <IdleShowGuard />
              <StationStatusProvider>
                <SidebarProvider data-surface="dashboard">
                  <AppSidebar user={user} />
                  <DashboardShell>{children}</DashboardShell>
                </SidebarProvider>
              </StationStatusProvider>
            </ProCheckoutProvider>
          </StationProvider>
        </AccountProvider>
      </BroadcastProvider>
    </RealtimeProvider>
    </RootDocument>
  )
}

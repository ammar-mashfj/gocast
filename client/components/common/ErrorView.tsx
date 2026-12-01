"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { IconAlertTriangle } from "@tabler/icons-react"
import { reloadOnceForStaleBuild } from "@/lib/staleBuild"

/**
 * The error screen for a page that threw. Each root tree re-exports it as
 * its error.tsx; there is no app/layout.tsx to hang a single one off.
 */
export function ErrorView({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  // A tab from before a deploy asking for chunks that are gone (lib/staleBuild).
  useEffect(() => {
    reloadOnceForStaleBuild(error)
  }, [error])

  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <Card className="max-w-md w-full">
        <CardContent className="flex flex-col items-center text-center py-10">
          <div className="size-12 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
            <IconAlertTriangle size={24} className="text-destructive" />
          </div>
          <h2 className="text-lg font-medium mb-2">Something went wrong</h2>
          <p className="text-sm text-muted-foreground mb-6">
            {error.message || "An unexpected error occurred."}
          </p>
          <Button onClick={reset}>Try again</Button>
        </CardContent>
      </Card>
    </div>
  )
}

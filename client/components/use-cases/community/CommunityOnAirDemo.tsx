"use client"

import { IconHeadphones, IconMapPin } from "@tabler/icons-react"
import { useTranslations } from "next-intl"
import { StatusLamp } from "@/components/ds/StatusLamp"
import { cn } from "@/lib/utils"
import { demoListeners, useDemoClock } from "../useDemoClock"

/**
 * The community hero: one station, many voices, acted out. Each step is a
 * different presenter on air from a different place, with who's next under
 * it. Live shows are red; the recorded one is AutoDJ violet (a Pro slot).
 * No play button: a labelled preview. Eastside and its people are made up.
 */

/** Who and the show: `For.community-radio.people.<id>`; where from: `…demo.where.<id>`. */
const EVENING = [
  { id: "amira", kind: "live" as const },
  { id: "youth", kind: "live" as const },
  { id: "tom", kind: "recorded" as const },
  { id: "joy", kind: "live" as const },
]

const STEP_S = 7

export function CommunityOnAirDemo() {
  const { ref, secs } = useDemoClock<HTMLDivElement>()
  const t = useTranslations("For.community-radio")
  const i = Math.floor(secs / STEP_S) % EVENING.length
  const person = (id: string) => ({ who: t(`people.${id}.who`), show: t(`people.${id}.show`) })
  const now = { ...EVENING[i], ...person(EVENING[i].id), where: t(`demo.where.${EVENING[i].id}`) }
  const next = person(EVENING[(i + 1) % EVENING.length].id)
  const live = now.kind === "live"

  return (
    <div className="flex w-full max-w-md flex-col gap-2.5">
      <span className="eyebrow-sm px-1 text-text-faint">{t("demo.preview")}</span>
      <div ref={ref} className="flex flex-col gap-4 rounded-card bg-card p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="truncate font-display text-heading">Eastside Community Radio</span>
          <span className="inline-flex items-center gap-2 font-mono text-body-sm tabular-nums text-muted-foreground">
            <IconHeadphones size={16} />
            <span className="text-foreground">{demoListeners(63, secs)}</span>
          </span>
        </div>

        <div
          key={now.id}
          className={cn(
            "flex animate-in fade-in items-center gap-4 rounded-well p-4 duration-500",
            live ? "bg-live-tint" : "bg-on-air-tint",
          )}
        >
          <span
            className={cn(
              "flex size-14 shrink-0 items-center justify-center rounded-full font-display text-title",
              live ? "bg-live text-live-ink" : "bg-on-air text-live-ink",
            )}
          >
            {now.who[0]}
          </span>
          <div className="flex min-w-0 flex-col gap-1">
            {live ? (
              <StatusLamp tone="live" size="sm" pulse>
                {t("demo.liveNow")}
              </StatusLamp>
            ) : (
              <StatusLamp tone="onair" size="sm">
                {t("demo.recorded")}
              </StatusLamp>
            )}
            <span className="truncate text-body font-semibold">
              {now.who} — {now.show}
            </span>
            <span className="inline-flex items-center gap-1.5 truncate text-body-sm text-muted-foreground">
              <IconMapPin size={14} className="shrink-0" /> {now.where}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 px-1 text-body-sm">
          <span className="eyebrow-sm text-text-faint">{t("demo.next")}</span>
          <span className="truncate text-muted-foreground">
            <span className="font-semibold text-foreground">{next.who}</span> · {next.show}
          </span>
        </div>
      </div>
    </div>
  )
}

import { useTranslations } from "next-intl"
import { cn } from "@/lib/utils"

/**
 * The diaspora page's centrepiece: an airport departure board, because a
 * diaspora station is home, sent everywhere it went. One show (Sunday
 * evening in Lagos) and its local time in each country listeners are in,
 * with the share each country makes up (the Pro audience page's
 * "by country"). Times are for late November (no daylight saving anywhere
 * on the board). Static.
 */

/** Each row's words are `For.diaspora-radio.boardDemo.rows.<id>.{country,note}`; every row is a Sunday. */
const ROWS = [
  { id: "ng", note: true, time: "20:00", share: 22, home: true },
  { id: "uk", note: false, time: "19:00", share: 31 },
  { id: "us", note: true, time: "13:00", share: 19 },
  { id: "ca", note: true, time: "14:00", share: 11 },
  { id: "ie", note: false, time: "19:00", share: 9 },
  { id: "ae", note: true, time: "23:00", share: 8 },
] as const

export function DepartureBoard() {
  const t = useTranslations("For.diaspora-radio.boardDemo")
  return (
    <figure className="flex flex-col gap-4 overflow-hidden rounded-card bg-[#0b0a09] p-4 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3 px-1 font-mono">
        <span className="text-body-sm font-semibold tracking-[0.18em] text-fault uppercase">{t("show")}</span>
        <span className="text-caption tracking-widest text-text-faint uppercase">{t("stationTime", { time: "20:00" })}</span>
      </div>
      <table className="w-full border-separate border-spacing-y-1.5 font-mono">
        <thead>
          <tr className="text-left text-[0.6875rem] tracking-[0.16em] text-text-faint uppercase">
            <th scope="col" className="px-3 pb-1 font-medium">{t("listeningIn")}</th>
            <th scope="col" className="px-3 pb-1 text-right font-medium">{t("localTime")}</th>
            <th scope="col" className="hidden px-3 pb-1 text-right font-medium sm:table-cell">{t("share")}</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.id} className={cn("text-fault", "home" in r && r.home && "text-ok")}>
              <th scope="row" className="rounded-l-[6px] bg-[#16140f] px-3 py-3 text-left font-semibold tracking-wide uppercase">
                <span className="block truncate text-body-sm sm:text-body">{t(`rows.${r.id}.country`)}</span>
                {r.note && <span className="block text-[0.6875rem] tracking-[0.14em] text-text-faint">{t(`rows.${r.id}.note`)}</span>}
              </th>
              <td className="bg-[#16140f] px-3 py-3 text-right text-body tabular-nums sm:text-title-sm">
                <span className="text-text-faint">{t("day")} </span>
                {r.time}
              </td>
              <td className="hidden rounded-r-[6px] bg-[#16140f] px-3 py-3 text-right text-body-sm tabular-nums sm:table-cell">
                {r.share}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="px-1 text-body-sm text-text-faint text-pretty">
        {t("caption")}
      </figcaption>
    </figure>
  )
}

import type { ArticleTranslation } from "../articles"
import BroadcastingFromYourPhoneBody, { meta as broadcastingFromYourPhone } from "./broadcasting-from-your-phone"
import HowToSchedulePlaylistsOnYourRadioStationBody, { meta as howToSchedulePlaylistsOnYourRadioStation } from "./how-to-schedule-playlists-on-your-radio-station"
import HowDoesAnInternetRadioStationWorkBody, { meta as howDoesAnInternetRadioStationWork } from "./how-does-an-internet-radio-station-work"
import HowMuchDoesItCostToRunAnInternetRadioStationBody, { meta as howMuchDoesItCostToRunAnInternetRadioStation } from "./how-much-does-it-cost-to-run-an-internet-radio-station"
import KeepYourRadioStationOnAir247Body, { meta as keepYourRadioStationOnAir247 } from "./keep-your-radio-station-on-air-24-7"
import HowToStartAnInternetRadioStation2026Body, { meta as howToStartAnInternetRadioStation2026 } from "./how-to-start-an-internet-radio-station-2026"

/**
 * The Spanish blog (lib/i18n.ts). One file per post, beside the English one's
 * name: it exports `meta` (title, description, FAQs…) and the Body. Same
 * slug as the English post, so `/es/blog/<slug>` and `/blog/<slug>` are a
 * pair. A post missing here 404s under /es and is left out of the Spanish
 * index and sitemap.
 */
export const ES_ARTICLES: Record<string, ArticleTranslation> = {
  "broadcasting-from-your-phone": { ...broadcastingFromYourPhone, Body: BroadcastingFromYourPhoneBody },
  "how-to-schedule-playlists-on-your-radio-station": { ...howToSchedulePlaylistsOnYourRadioStation, Body: HowToSchedulePlaylistsOnYourRadioStationBody },
  "how-does-an-internet-radio-station-work": { ...howDoesAnInternetRadioStationWork, Body: HowDoesAnInternetRadioStationWorkBody },
  "how-much-does-it-cost-to-run-an-internet-radio-station": { ...howMuchDoesItCostToRunAnInternetRadioStation, Body: HowMuchDoesItCostToRunAnInternetRadioStationBody },
  "keep-your-radio-station-on-air-24-7": { ...keepYourRadioStationOnAir247, Body: KeepYourRadioStationOnAir247Body },
  "how-to-start-an-internet-radio-station-2026": { ...howToStartAnInternetRadioStation2026, Body: HowToStartAnInternetRadioStation2026Body },
}

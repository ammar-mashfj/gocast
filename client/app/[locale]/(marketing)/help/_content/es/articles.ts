import type { HelpTranslation } from "../articles"
import CreateYourAccountBody, { meta as createYourAccount } from "./create-your-account"
import CreateYourStationBody, { meta as createYourStation } from "./create-your-station"
import YourPlayerPageBody, { meta as yourPlayerPage } from "./your-player-page"
import FreeAndProBody, { meta as freeAndPro } from "./free-and-pro"
import TurningYourStationOnAndOffBody, { meta as turningYourStationOnAndOff } from "./turning-your-station-on-and-off"
import GoLiveFromYourBrowserBody, { meta as goLiveFromYourBrowser } from "./go-live-from-your-browser"
import UsingTheStudioBody, { meta as usingTheStudio } from "./using-the-studio"
import BroadcastFromButtOrMixxxBody, { meta as broadcastFromButtOrMixxx } from "./broadcast-from-butt-or-mixxx"
import UploadYourMusicBody, { meta as uploadYourMusic } from "./upload-your-music"
import PlaylistsAndTheRotationBody, { meta as playlistsAndTheRotation } from "./playlists-and-the-rotation"
import SchedulePlaylistsByTimeBody, { meta as schedulePlaylistsByTime } from "./schedule-playlists-by-time"
import ShareYourStationBody, { meta as shareYourStation } from "./share-your-station"
import EmbedThePlayerBody, { meta as embedThePlayer } from "./embed-the-player"
import ReadYourAudiencePageBody, { meta as readYourAudiencePage } from "./read-your-audience-page"
import NobodyCanHearMyStationBody, { meta as nobodyCanHearMyStation } from "./nobody-can-hear-my-station"
import MyEncoderWontConnectBody, { meta as myEncoderWontConnect } from "./my-encoder-wont-connect"
import MyStationWentOffAirBody, { meta as myStationWentOffAir } from "./my-station-went-off-air"

/**
 * The Spanish help centre (lib/i18n.ts). One file per article, beside the
 * English one's name: it exports `meta` (title, description) and the Body.
 * Same slug as the English article. The dashboard it describes is English,
 * so button and screen names stay in English inside the Spanish prose.
 */
export const ES_HELP_ARTICLES: Record<string, HelpTranslation> = {
  "create-your-account": { ...createYourAccount, Body: CreateYourAccountBody },
  "create-your-station": { ...createYourStation, Body: CreateYourStationBody },
  "your-player-page": { ...yourPlayerPage, Body: YourPlayerPageBody },
  "free-and-pro": { ...freeAndPro, Body: FreeAndProBody },
  "turning-your-station-on-and-off": { ...turningYourStationOnAndOff, Body: TurningYourStationOnAndOffBody },
  "go-live-from-your-browser": { ...goLiveFromYourBrowser, Body: GoLiveFromYourBrowserBody },
  "using-the-studio": { ...usingTheStudio, Body: UsingTheStudioBody },
  "broadcast-from-butt-or-mixxx": { ...broadcastFromButtOrMixxx, Body: BroadcastFromButtOrMixxxBody },
  "upload-your-music": { ...uploadYourMusic, Body: UploadYourMusicBody },
  "playlists-and-the-rotation": { ...playlistsAndTheRotation, Body: PlaylistsAndTheRotationBody },
  "schedule-playlists-by-time": { ...schedulePlaylistsByTime, Body: SchedulePlaylistsByTimeBody },
  "share-your-station": { ...shareYourStation, Body: ShareYourStationBody },
  "embed-the-player": { ...embedThePlayer, Body: EmbedThePlayerBody },
  "read-your-audience-page": { ...readYourAudiencePage, Body: ReadYourAudiencePageBody },
  "nobody-can-hear-my-station": { ...nobodyCanHearMyStation, Body: NobodyCanHearMyStationBody },
  "my-encoder-wont-connect": { ...myEncoderWontConnect, Body: MyEncoderWontConnectBody },
  "my-station-went-off-air": { ...myStationWentOffAir, Body: MyStationWentOffAirBody },
}

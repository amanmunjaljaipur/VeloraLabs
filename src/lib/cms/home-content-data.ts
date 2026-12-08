import type { HomeContentData } from "@/lib/cms/home-content-types";
import { readCmsJsonForTracks } from "@/lib/cms/track-overlay";

export type { HomeContentData } from "@/lib/cms/home-content-types";

export function getHomeContentData(): HomeContentData {
  return readCmsJsonForTracks<HomeContentData>("home-content.json");
}
import { readCmsJsonForTracks } from "@/lib/cms/track-overlay";

export interface TrustChannel {
  name: string;
  href: string;
  description: string;
  category: string;
  internal?: boolean;
}

export interface TrustHighlight {
  label: string;
  value: string;
  href: string;
}

export interface TrustDirectory {
  name: string;
  href: string;
  note: string;
}

export interface TrustSignals {
  headline: string;
  summary: string;
  channels: TrustChannel[];
  directories?: TrustDirectory[];
  highlights: TrustHighlight[];
}

export function getTrustSignals(): TrustSignals {
  return readCmsJsonForTracks<TrustSignals>("trust-signals.json");
}
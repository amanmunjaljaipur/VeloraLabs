import { readCmsJsonForTracks } from "@/lib/cms/track-overlay";
import { TESTIMONIALS_ENABLED, TESTIMONIAL_PAGES } from "@/lib/tracks";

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

const SOCIAL_PROOF_WORDS = /testimonial|review|learner|trusted|choose|rating|students say|parents say/i;

export function getTrustSignals(): TrustSignals {
  const data = readCmsJsonForTracks<TrustSignals>("trust-signals.json");
  if (TESTIMONIALS_ENABLED) return data;
  // None of the testimonials are real yet: drop highlights that link to testimonial pages or claim reviews.
  return {
    ...data,
    headline: data.headline.replace(/\bTrusted\s+/i, ""),
    summary: SOCIAL_PROOF_WORDS.test(data.summary)
      ? "Live sessions, mental models and hands-on AI learning, with free content on YouTube and LinkedIn."
      : data.summary,
    highlights: data.highlights.filter(
      (h) => !TESTIMONIAL_PAGES.includes(h.href) && !SOCIAL_PROOF_WORDS.test(`${h.label} ${h.value}`)
    ),
  };
}
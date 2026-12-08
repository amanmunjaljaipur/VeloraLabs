import type { SiteFaqCategory } from "@/lib/cms/faq-content-types";
import { readCmsJsonForTracks } from "@/lib/cms/track-overlay";

export type { SiteFaqCategory } from "@/lib/cms/faq-content-types";

interface FaqContentFile {
  categories: SiteFaqCategory[];
}

export function getSiteFaqCategories(): SiteFaqCategory[] {
  return readCmsJsonForTracks<FaqContentFile>("faq-content.json").categories;
}

export function getTotalFaqCount(): number {
  return getSiteFaqCategories().reduce((sum, cat) => sum + cat.items.length, 0);
}
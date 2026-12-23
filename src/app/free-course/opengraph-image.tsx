import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = "Verlin Labs free AI course for school students";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard({
    eyebrow: "Free course",
    headline: "Free AI Course for School Students",
    subtitle: "8 short lessons on AI basics, safe use and studying smarter · Classes 6–12 · English & Hindi",
  });
}

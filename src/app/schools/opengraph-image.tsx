import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = "Verlin Labs AI workshops for schools";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard({
    eyebrow: "For schools",
    headline: "AI Workshops for Schools",
    subtitle: "Live, safety-first AI workshops for students in Classes 6–12 · Pune · Ahmedabad · Jaipur",
  });
}

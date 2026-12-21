import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = "Verlin Labs free 2-hour AI intro session for students and parents";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard({
    eyebrow: "Free live session",
    headline: "Free 2-Hour AI Intro Session",
    subtitle: "For school students in Classes 6–12 and their parents · Mental models, hands-on practice and Q&A",
  });
}

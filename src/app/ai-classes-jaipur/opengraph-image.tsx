import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = "Verlin Labs AI classes in Jaipur for Class 6-12 students";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard({
    eyebrow: "Jaipur",
    headline: "AI Classes in Jaipur",
    subtitle: "Live online AI classes for school students in Classes 6–12 and their parents · Start with a free live session",
  });
}

import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = "Verlin Labs parent's guide to AI for kids in Classes 6-12";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard({
    eyebrow: "For parents",
    headline: "AI for Kids: A Parent's Guide",
    subtitle: "Safety, homework honesty and school readiness · Classes 6–12 · Live online",
  });
}

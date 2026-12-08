import { ALL_SOCIAL_URLS } from "@/lib/brand-social";
import { SITE_ORIGIN } from "@/lib/seo";
import { SCHOOLS_ONLY } from "@/lib/tracks";

export function WebSiteJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Verlin Labs",
    alternateName: ["Verlin Labs AI Education", "Verlin Labs India"],
    url: SITE_ORIGIN,
    description: SCHOOLS_ONLY
      ? "Verlin Labs - live online AI classes for school students in Classes 6-12 in India. Free 2-hour session, mental models, and AI workshops for schools."
      : "Verlin Labs - clarity-first AI training in India. Free sessions, mental models, library guides, and live programs for students, engineers, and product managers.",
    inLanguage: "en-IN",
    about: [
      "Artificial intelligence education",
      "Mental models for complex technology",
      "Live online AI workshops in India",
    ],
    keywords: SCHOOLS_ONLY
      ? "AI classes for school students, AI course for Classes 6-12, AI workshops for schools, mental models, learn AI safely"
      : "AI training India, mental models, LLM courses, AI for students, AI for engineers, AI for product managers",
    publisher: {
      "@type": "Organization",
      name: "Verlin Labs",
      url: SITE_ORIGIN,
    },
    sameAs: [...ALL_SOCIAL_URLS],
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_ORIGIN}/library?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
import { CONTACT_EMAIL } from "@/lib/brand-email";
import { SITE_ORIGIN } from "@/lib/seo";

/**
 * Service JSON-LD for /schools (reach backlog #9).
 * Deliberately no prices, offers, ratings, reviews or statistics: only facts
 * already stated on the page (Classes 6-12, school workshops, Pune first, India).
 */
export function SchoolsServiceJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Workshops for Schools",
    description:
      "Live, safety-first AI literacy workshops for school students in Classes 6-12, built on mental models and supervised, hands-on practice. In-school workshops start in February 2027, with schools in Pune first.",
    serviceType: "AI literacy workshops for schools",
    category: "AI literacy education",
    url: `${SITE_ORIGIN}/schools`,
    provider: {
      "@type": ["Organization", "EducationalOrganization"],
      name: "Verlin Labs",
      url: SITE_ORIGIN,
      email: CONTACT_EMAIL,
    },
    areaServed: [
      { "@type": "City", name: "Pune" },
      { "@type": "State", name: "Maharashtra" },
      { "@type": "City", name: "Ahmedabad" },
      { "@type": "State", name: "Gujarat" },
      { "@type": "City", name: "Jaipur" },
      { "@type": "State", name: "Rajasthan" },
      { "@type": "Country", name: "India" },
    ],
    audience: [
      {
        "@type": "EducationalAudience",
        educationalRole: "school",
        audienceType: "Schools",
      },
      {
        "@type": "EducationalAudience",
        educationalRole: "teacher",
        audienceType: "School teachers",
      },
      {
        "@type": "EducationalAudience",
        educationalRole: "student",
        audienceType: "School students, Classes 6-12",
        educationalLevel: "Classes 6-12",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

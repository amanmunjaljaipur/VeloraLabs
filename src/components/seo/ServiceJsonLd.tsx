import { CONTACT_EMAIL } from "@/lib/brand-email";
import { SITE_ORIGIN } from "@/lib/seo";

export function ServiceJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Workshops for Schools",
    description:
      "Live, safety-first AI workshops for school students in Classes 6-12.",
    provider: {
      "@type": "EducationalOrganization",
      name: "Verlin Labs",
      url: SITE_ORIGIN,
      email: CONTACT_EMAIL,
      areaServed: "IN",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    serviceType: "AI workshops for schools",
    audience: {
      "@type": "Audience",
      audienceType: "School students (Classes 6-12)",
    },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      url: `${SITE_ORIGIN}/contact`,
      priceCurrency: "INR",
    },
    url: `${SITE_ORIGIN}/schools`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
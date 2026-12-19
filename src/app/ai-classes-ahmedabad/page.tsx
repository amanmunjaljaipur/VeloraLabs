import { CityLandingPage } from "@/components/sections/CityLandingPage";
import { CITY_PAGES } from "@/lib/city-pages";
import { createMetadata } from "@/lib/seo";

const data = CITY_PAGES.ahmedabad!;

export const metadata = createMetadata({
  title: data.metaTitle,
  description: data.metaDescription,
  keywords: data.keywords,
  path: `/${data.slug}`,
  image: "/images/audience-students-hero-v3.jpg",
  absoluteTitle: true,
});

export default function Page() {
  return <CityLandingPage data={data} />;
}

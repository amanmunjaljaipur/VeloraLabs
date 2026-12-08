import { getBlogPostSitemapEntries } from "@/lib/blog/sitemap";
import { getXmlSitemapEntries } from "@/lib/site-sitemap";
import type { MetadataRoute } from "next";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, blogPosts] = await Promise.all([
    Promise.resolve(getXmlSitemapEntries()),
    getBlogPostSitemapEntries(),
  ]);
  const seen = new Set(pages.map((p) => p.url));
  return [...pages, ...blogPosts.filter((p) => !seen.has(p.url))];
}

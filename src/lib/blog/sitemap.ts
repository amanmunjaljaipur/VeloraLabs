import { getLibraryItems, isLibraryItemHidden } from "@/lib/content";
import { getPublishedBlogPosts } from "@/lib/blog/store";
import { SITE_ORIGIN } from "@/lib/seo";
import type { MetadataRoute } from "next";

/**
 * /blog/<slug> entries for every published Blog Studio post (Gen AI or
 * manual) plus the static library articles that /blog also serves.
 * Kept separate from site-sitemap.ts because blog posts live in runtime
 * storage (Postgres/Blob) and need an async read.
 */
export async function getBlogPostSitemapEntries(): Promise<MetadataRoute.Sitemap> {
  const entries = new Map<string, MetadataRoute.Sitemap[number]>();

  for (const item of getLibraryItems()) {
    if (!["Article", "Guide", "Workshop"].includes(item.type)) continue;
    if (isLibraryItemHidden(item)) continue;
    entries.set(item.slug, {
      url: `${SITE_ORIGIN}/blog/${item.slug}`,
      changeFrequency: "monthly",
      priority: 0.55,
    });
  }

  try {
    for (const post of await getPublishedBlogPosts()) {
      if (isLibraryItemHidden({ audience: post.audience })) continue;
      const last = post.updatedAt ?? post.publishedAt;
      const date = last ? new Date(last) : undefined;
      entries.set(post.slug, {
        url: `${SITE_ORIGIN}/blog/${post.slug}`,
        ...(date && !Number.isNaN(date.getTime()) ? { lastModified: date } : {}),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  } catch (error) {
    console.error("[sitemap] failed to load blog posts:", error);
  }

  return [...entries.values()];
}

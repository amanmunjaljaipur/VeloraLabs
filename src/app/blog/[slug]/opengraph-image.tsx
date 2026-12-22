import { blogPostToLibraryItem, getBlogPostBySlug } from "@/lib/blog/store";
import { getLibraryItem } from "@/lib/content";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = "Verlin Labs blog post";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

// Posts are read from the latest committed store (same as the blog page), so render per request.
export const dynamic = "force-dynamic";

const FALLBACK_TITLE = "AI Guides for Classes 6–12 & Parents";

/** Short pill label: the post's content type ("Guide" / "Article"), else "Blog". */
function pillLabel(type?: string) {
  const t = (type ?? "").trim();
  return t && t.length <= 18 ? `Blog · ${t}` : "Blog";
}

/**
 * T10: per-post OG title card for /blog/[slug], using the shared T9 card design.
 * Resolves the post the same way as src/app/blog/[slug]/page.tsx; unknown,
 * unpublished or failing slugs get a clean branded fallback card.
 */
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let title = FALLBACK_TITLE;
  let type: string | undefined;

  try {
    const scheduled = await getBlogPostBySlug(slug);
    if (scheduled) {
      if (scheduled.status === "published") {
        const item = blogPostToLibraryItem(scheduled);
        title = item.title || FALLBACK_TITLE;
        type = item.type;
      }
    } else {
      const item = getLibraryItem(slug);
      if (item) {
        title = item.title || FALLBACK_TITLE;
        type = item.type;
      }
    }
  } catch {
    // Keep the fallback card rather than failing the image request.
  }

  return renderOgCard({
    eyebrow: pillLabel(type),
    headline: title,
    subtitle: "Verlin Labs · AI for Classes 6–12 & Parents",
    footer: "verlinlabs.com/blog",
  });
}

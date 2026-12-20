import {
  blogPostToLibraryItem,
  getPublishedBlogPosts,
} from "@/lib/blog/store";
import { getLibraryItems, isLibraryItemHidden, type LibraryItem } from "@/lib/content";

/** Normalised tag for overlap matching ("AI for Students" -> "ai for students"). */
function normTag(tag: string): string {
  return tag.trim().toLowerCase();
}

/** Tags that appear on most posts and say little about the topic. */
const GENERIC_TAGS = new Set(["ai literacy", "ai", "fundamentals", "best practices", "education"]);

const SCHOOL_FOCUS = /student|parent|school|teacher|class|kid|child|safety|chatgpt|learning/i;

function schoolFocusScore(item: LibraryItem): number {
  const text = [item.slug, item.title, item.audience, ...item.tags].join(" ");
  let score = 0;
  if (item.audience === "students") score += 2;
  if (SCHOOL_FOCUS.test(text)) score += 2;
  if (/parent/i.test(text)) score += 1;
  return score;
}

/**
 * Every post that is publicly listed on /blog: library articles plus published
 * blog posts, with retired Engineers / PM posts removed (same rules as /blog).
 */
export async function getPublicBlogItems(): Promise<LibraryItem[]> {
  const libraryPosts = getLibraryItems().filter((item) =>
    ["Article", "Guide", "Workshop"].includes(item.type)
  );
  const published = (await getPublishedBlogPosts()).map(blogPostToLibraryItem);
  const bySlug = new Map<string, LibraryItem>();
  for (const post of libraryPosts) bySlug.set(post.slug, post);
  for (const post of published) bySlug.set(post.slug, post);
  return Array.from(bySlug.values()).filter((post) => !isLibraryItemHidden(post));
}

/**
 * Picks up to `limit` related posts for a blog article:
 * explicit relatedSlugs first, then shared tags, then schools/parent/student
 * relevance, then recency. Never returns the current post or hidden tracks.
 */
export async function getRelatedBlogPosts(
  current: LibraryItem,
  limit = 3
): Promise<LibraryItem[]> {
  const pool = (await getPublicBlogItems()).filter((p) => p.slug !== current.slug);
  const currentTags = new Set((current.tags ?? []).map(normTag));
  const explicit = new Set(current.relatedSlugs ?? []);

  const scored = pool.map((post) => {
    let score = 0;
    if (explicit.has(post.slug)) score += 100;
    for (const tag of post.tags ?? []) {
      const t = normTag(tag);
      if (currentTags.has(t)) score += GENERIC_TAGS.has(t) ? 1 : 4;
    }
    score += schoolFocusScore(post);
    return { post, score };
  });

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return (b.post.updatedAt ?? b.post.publishedAt).localeCompare(
      a.post.updatedAt ?? a.post.publishedAt
    );
  });

  return scored.slice(0, limit).map((s) => s.post);
}

import { isRepoStorageConfigured, writeRepoFile } from "@/lib/blog/github-content";

/**
 * Sources a fresh, relevant cover image for each generated blog post instead
 * of reusing one static image per sequence. Uses Openverse (openverse.org) -
 * a free, no-API-key search engine over openly-licensed (CC/public domain)
 * images - so this works out of the box on the free tier alongside the free
 * Groq/Gemini text generation, no paid image API required.
 *
 * The chosen image is re-hosted in the site repo (public/images/blog/covers, same storage as manual uploads; was Vercel Blob,
 * for JSON persistence) so we control uptime/caching and never hotlink a
 * third-party origin that could disappear or rate-limit us.
 *
 * On any failure this returns null and the caller falls back to the
 * sequence's default static image - generation must never break because an
 * image search had a bad day.
 */

const OPENVERSE_SEARCH_URL = "https://api.openverse.org/v1/images/";
const MAX_BYTES = 8 * 1024 * 1024; // 8MB safety cap
const FETCH_TIMEOUT_MS = 12_000;
// This project's Blob store is private-only (fixed at store creation - see
// https://vercel.com/docs/vercel-blob/private-storage), so uploads use
// access:"private" and are served back out through /api/media/... instead
// of the raw blob.url, which would 403 for a reader's browser.

interface OpenverseResult {
  id: string;
  title?: string;
  url: string; // direct image asset URL
  width?: number;
  height?: number;
  license?: string;
}

/**
 * Builds a search query biased toward the kind of clean, professional,
 * abstract-tech imagery that performs well as a LinkedIn link-preview card -
 * i.e. avoids generic clipart and steers toward photography/illustration
 * that reads well at small thumbnail size.
 */
export function buildImageSearchQuery(input: {
  title: string;
  tags: string[];
  sequenceLabel: string;
}): string {
  const topicWords = input.tags.slice(0, 2).join(" ") || input.sequenceLabel;
  // Keep it short - Openverse (like most stock search) works best with 2-3
  // concrete nouns, not full sentences. Combining too many qualifier words
  // with the license/size filters below was returning zero results, which
  // silently fell back to the same static image every time.
  return `${topicWords} technology`.trim();
}

/**
 * Single Openverse query attempt. Deliberately does NOT filter by
 * orientation/aspect_ratio/size server-side - Openverse's combined filters
 * are strict enough that a specific 2-3 word query plus those constraints
 * regularly returns zero results. Width is filtered client-side instead,
 * against a wider fetched batch.
 */
async function searchOpenverseOnce(query: string): Promise<OpenverseResult[]> {
  const params = new URLSearchParams({
    q: query,
    license_type: "commercial,modification",
    mature: "false",
    page_size: "20",
  });

  const res = await fetch(`${OPENVERSE_SEARCH_URL}?${params.toString()}`, {
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    headers: { Accept: "application/json" },
  });
  if (!res.ok) return [];

  const data = (await res.json()) as { results?: OpenverseResult[] };
  return (data.results ?? []).filter((r) => r.url && (r.width ?? 0) >= 640);
}

async function searchOpenverse(query: string): Promise<OpenverseResult | null> {
  // Try the specific query first, then progressively broaden so a niche
  // topic phrase never results in "no image found" - falls all the way
  // back to a generic AI-education query as a last resort.
  const attempts = [query, query.split(" ").slice(0, 2).join(" "), "artificial intelligence"];

  let candidates: OpenverseResult[] = [];
  for (const attempt of attempts) {
    candidates = await searchOpenverseOnce(attempt);
    if (candidates.length > 0) break;
  }
  if (!candidates.length) return null;

  // Pick pseudo-randomly among the top candidates so repeated posts in the
  // same sequence don't all grab the #1 result.
  const pick = candidates[Math.floor(Math.random() * Math.min(candidates.length, 8))];
  return pick ?? null;
}

/**
 * Fetches a relevant image for `query`, commits it to the repo under public/images/blog/covers/ (was Vercel Blob)
 * `blog-images/<slug>.<ext>`, and returns the hosted URL. Returns null on
 * any failure (network, no BLOB token, bad content-type, etc.).
 */
export async function fetchBlogCoverImage(input: {
  query: string;
  slug: string;
}): Promise<string | null> {
  if (!isRepoStorageConfigured()) return null;

  try {
    const picked = await searchOpenverse(input.query);
    if (!picked) return null;

    const imgRes = await fetch(picked.url, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!imgRes.ok) return null;

    const contentType = imgRes.headers.get("content-type") || "";
    if (!/^image\/(jpeg|jpg|png|webp)/i.test(contentType)) return null;

    const buffer = Buffer.from(await imgRes.arrayBuffer());
    if (buffer.byteLength === 0 || buffer.byteLength > MAX_BYTES) return null;

    const ext = contentType.includes("png")
      ? "png"
      : contentType.includes("webp")
        ? "webp"
        : "jpg";

    const name = `${input.slug}-${Date.now()}.${ext}`;
    await writeRepoFile({
      path: `public/images/blog/covers/${name}`,
      content: buffer,
      message: `Blog Studio: add cover image ${name}`,
    });

    return `/images/blog/covers/${name}`;
  } catch (error) {
    console.error("[blog] image search failed, using fallback image:", error);
    return null;
  }
}

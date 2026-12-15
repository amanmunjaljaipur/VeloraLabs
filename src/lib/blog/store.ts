import fs from "fs";
import path from "path";
import type { LibraryItem } from "@/lib/content";
import type { BlogPost, BlogPostStatus, BlogStore } from "@/lib/blog/types";
import {
  isRepoStorageConfigured,
  rawRepoUrl,
  readRepoFile,
  RepoStorageError,
  writeRepoFile,
} from "@/lib/blog/github-content";

/**
 * Blog Studio storage (Dec 2026): posts live in the repo at content/blog/posts.json.
 *
 * - Public pages (/blog, /blog/[slug], sitemap) read the copy bundled with the
 *   deployment: no storage call per page view, nothing that a quota can suspend.
 * - Admin reads/writes go through the GitHub Contents API (BLOG_GITHUB_TOKEN),
 *   so the admin always sees the latest committed state. Each save is one commit
 *   to main and Vercel redeploys the public site automatically (~2-3 min).
 * - Local dev without a token reads/writes the file on disk.
 *
 * Previously this lived in Vercel Blob (verlin-labs/data/blog-posts.json), which
 * was force-read on every blog request and got the store suspended on Hobby.
 */

export const BLOG_POSTS_REPO_PATH = "content/blog/posts.json";
const BUNDLED_PATH = path.join(process.cwd(), "content", "blog", "posts.json");

const EMPTY: BlogStore = {
  version: 1,
  updatedAt: new Date(0).toISOString(),
  posts: [],
};

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 72);
}

function parseStore(raw: string): BlogStore {
  const data = JSON.parse(raw.replace(/^\uFEFF/, "")) as Partial<BlogStore>;
  return {
    version: data.version ?? 1,
    updatedAt: data.updatedAt ?? EMPTY.updatedAt,
    posts: Array.isArray(data.posts) ? data.posts : [],
  };
}

function isVercelRuntime(): boolean {
  return process.env.VERCEL === "1" || Boolean(process.env.VERCEL_ENV);
}

/**
 * Public pages read the latest committed posts from the public raw GitHub URL, cached for a
 * short time, so a post saved in Blog Studio is live within about a minute instead of waiting
 * for the next deployment. If GitHub is slow or unavailable, the copy bundled with the
 * deployment is used. No token is needed and no new dependency is added.
 */
const PUBLIC_FRESH_TTL_MS = 60_000;
const PUBLIC_FETCH_TIMEOUT_MS = 2_500;
let publicCache: { store: BlogStore; at: number } | null = null;

async function readPublicStore(): Promise<BlogStore> {
  const bundled = readBundled();
  if (!isVercelRuntime()) return bundled;
  if (publicCache && Date.now() - publicCache.at < PUBLIC_FRESH_TTL_MS) return publicCache.store;
  try {
    const res = await fetch(rawRepoUrl(BLOG_POSTS_REPO_PATH), {
      cache: "no-store",
      signal: AbortSignal.timeout(PUBLIC_FETCH_TIMEOUT_MS),
    });
    if (!res.ok) return publicCache?.store ?? bundled;
    const store = parseStore(await res.text());
    // Never replace real posts with an empty or broken file.
    if (store.posts.length === 0 && bundled.posts.length > 0) return bundled;
    publicCache = { store, at: Date.now() };
    return store;
  } catch (error) {
    console.error("[blog/store] fresh read from GitHub failed, using bundled posts:", error);
    return publicCache?.store ?? bundled;
  }
}

let bundledCache: BlogStore | null = null;

/** The posts file shipped with this deployment (what the public site shows). */
function readBundled(): BlogStore {
  if (bundledCache && isVercelRuntime()) return bundledCache;
  try {
    const store = parseStore(fs.readFileSync(BUNDLED_PATH, "utf8"));
    bundledCache = store;
    return store;
  } catch (error) {
    console.error("[blog/store] could not read content/blog/posts.json:", error);
    return { ...EMPTY, posts: [] };
  }
}

let latestCache: { store: BlogStore; sha: string | null; at: number } | null = null;
const LATEST_TTL_MS = 5_000;

/** Latest committed state (admin view). Falls back to the bundled copy. */
async function readLatest(force = false): Promise<{ store: BlogStore; sha: string | null }> {
  if (!isRepoStorageConfigured()) {
    return { store: readBundled(), sha: null };
  }
  if (!force && latestCache && Date.now() - latestCache.at < LATEST_TTL_MS) {
    return latestCache;
  }
  try {
    const file = await readRepoFile(BLOG_POSTS_REPO_PATH);
    // If the file is missing on the branch, start from the bundled copy, never from empty.
    const store = file ? parseStore(file.content.toString("utf8")) : readBundled();
    latestCache = { store, sha: file?.sha ?? null, at: Date.now() };
    return latestCache;
  } catch (error) {
    console.error("[blog/store] GitHub read failed, using bundled posts:", error);
    return { store: readBundled(), sha: null };
  }
}

/** Kept for existing callers: returns the latest store (admin view). */
export async function ensureBlogStoreLoaded(force = false): Promise<BlogStore> {
  return (await readLatest(force)).store;
}

function serialise(store: BlogStore): string {
  return `${JSON.stringify(store, null, 2)}\n`;
}

/**
 * Read-modify-write the posts file with optimistic locking. Retries on
 * conflicting concurrent commits so one save never drops another.
 */
async function mutateStore(
  message: string,
  apply: (store: BlogStore) => BlogStore | null
): Promise<BlogStore | null> {
  if (!isRepoStorageConfigured()) {
    if (isVercelRuntime()) {
      throw new RepoStorageError(
        "Blog storage is not connected yet: add the BLOG_GITHUB_TOKEN environment variable in Vercel.",
        503
      );
    }
    // Local dev: write straight to the repo file.
    const current = readBundled();
    const next = apply(current);
    if (!next) return null;
    const stamped = { ...next, updatedAt: new Date().toISOString() };
    fs.mkdirSync(path.dirname(BUNDLED_PATH), { recursive: true });
    fs.writeFileSync(BUNDLED_PATH, serialise(stamped), "utf8");
    bundledCache = stamped;
    return stamped;
  }

  for (let attempt = 0; attempt < 4; attempt++) {
    const { store, sha } = await readLatest(true);
    const next = apply(store);
    if (!next) return null;
    const stamped = { ...next, updatedAt: new Date().toISOString() };
    try {
      const res = await writeRepoFile({
        path: BLOG_POSTS_REPO_PATH,
        content: serialise(stamped),
        message,
        sha,
      });
      latestCache = { store: stamped, sha: res.sha, at: Date.now() };
      return stamped;
    } catch (error) {
      if (error instanceof RepoStorageError && error.status === 409 && attempt < 3) {
        await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
        continue;
      }
      throw error;
    }
  }
  throw new RepoStorageError("Could not save the post after several retries. Please try again.", 409);
}

export async function writeBlogStore(store: BlogStore): Promise<void> {
  await mutateStore("Blog Studio: update posts", () => store);
}

function sortPosts(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) =>
    (b.scheduledAt ?? b.publishedAt).localeCompare(a.scheduledAt ?? a.publishedAt)
  );
}

/** Admin listing (latest committed state). */
export async function listBlogPosts(filter?: {
  status?: BlogPostStatus | BlogPostStatus[];
}): Promise<BlogPost[]> {
  const { store } = await readLatest();
  if (!filter?.status) return sortPosts(store.posts);
  const statuses = Array.isArray(filter.status) ? filter.status : [filter.status];
  return sortPosts(store.posts.filter((p) => statuses.includes(p.status)));
}

export async function getBlogPost(id: string): Promise<BlogPost | undefined> {
  const { store } = await readLatest();
  return store.posts.find((p) => p.id === id);
}

/** Public: a post by slug (latest committed version, see readPublicStore). */
export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  return (await readPublicStore()).posts.find((p) => p.slug === slug);
}

export function uniqueBlogSlug(title: string, existing: BlogPost[]): string {
  const base = slugify(title) || `post-${Date.now()}`;
  let slug = base;
  let n = 1;
  const taken = new Set(existing.map((p) => p.slug));
  while (taken.has(slug)) {
    slug = `${base}-${n++}`;
  }
  return slug;
}

export async function saveBlogPost(post: BlogPost): Promise<BlogPost> {
  await mutateStore(`Blog Studio: save "${post.title.slice(0, 60)}" (${post.status}) /blog/${post.slug}`, (store) => {
    const idx = store.posts.findIndex((p) => p.id === post.id);
    const nextPosts = [...store.posts];
    if (idx >= 0) nextPosts[idx] = post;
    else nextPosts.unshift(post);
    return { ...store, posts: nextPosts };
  });
  return post;
}

export async function deleteBlogPost(id: string): Promise<boolean> {
  let removed = false;
  await mutateStore(`Blog Studio: delete post ${id}`, (store) => {
    const next = store.posts.filter((p) => p.id !== id);
    if (next.length === store.posts.length) return null;
    removed = true;
    return { ...store, posts: next };
  });
  return removed;
}

export function blogPostToLibraryItem(post: BlogPost): LibraryItem {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    description: post.description,
    summary: post.summary,
    duration: post.duration,
    level: post.level,
    audience: post.audience,
    type: post.type,
    featured: post.featured,
    image: post.image,
    author: post.author,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    tags: post.tags,
    sections: post.sections,
    bodyMarkdown: post.bodyMarkdown,
    keyTakeaway: post.keyTakeaway,
    relatedSlugs: post.relatedSlugs,
  };
}

/** Public: published posts for /blog and the sitemap (latest committed version, see readPublicStore). */
export async function getPublishedBlogPosts(): Promise<BlogPost[]> {
  return (await readPublicStore())
    .posts.filter((p) => p.status === "published")
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

/** Due scheduled posts whose scheduledAt is now or past */
export async function getDueScheduledPosts(now = new Date()): Promise<BlogPost[]> {
  const ts = now.toISOString();
  const { store } = await readLatest(true);
  return store.posts.filter(
    (p) => p.status === "scheduled" && p.scheduledAt && p.scheduledAt <= ts
  );
}

export async function publishDueBlogPosts(now = new Date()): Promise<BlogPost[]> {
  const ts = now.toISOString();
  // Cheap pre-check on the bundle so the cron never calls GitHub when nothing is due.
  const anyDue = (isRepoStorageConfigured() ? (await readLatest()).store : readBundled()).posts.some(
    (p) => p.status === "scheduled" && p.scheduledAt && p.scheduledAt <= ts
  );
  if (!anyDue) return [];

  const published: BlogPost[] = [];
  await mutateStore("Blog Studio: publish scheduled posts", (store) => {
    published.length = 0;
    const nextPosts = store.posts.map((post) => {
      if (post.status === "scheduled" && post.scheduledAt && post.scheduledAt <= ts) {
        const next: BlogPost = {
          ...post,
          status: "published",
          publishedAt: post.scheduledAt,
          updatedAt: ts,
        };
        published.push(next);
        return next;
      }
      return post;
    });
    return published.length ? { ...store, posts: nextPosts } : null;
  });
  return published;
}

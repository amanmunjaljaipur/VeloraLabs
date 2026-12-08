import { getLibraryItems } from "@/lib/content";
import {
  estimateMarkdownDuration,
  findMarkdownImageIssues,
  markdownToSections,
  SLUG_PATTERN,
  slugifyBlog,
} from "@/lib/blog/markdown";
import { listBlogPosts } from "@/lib/blog/store";
import type { BlogPost, BlogPostStatus } from "@/lib/blog/types";

export interface ManualPostInput {
  title?: string;
  slug?: string;
  /** Excerpt = meta description (and the summary shown under the title). */
  description?: string;
  summary?: string;
  bodyMarkdown?: string;
  tags?: string[] | string;
  image?: string;
  status?: BlogPostStatus;
  scheduledAt?: string | null;
  keyTakeaway?: string;
  audience?: BlogPost["audience"];
  level?: BlogPost["level"];
  type?: BlogPost["type"];
}

export class ManualPostError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

const DEFAULT_COVER = "/images/brand-mental-models.jpg";
const MAX_BODY_CHARS = 120_000;

export function normaliseTags(tags: string[] | string | undefined): string[] | undefined {
  if (tags === undefined) return undefined;
  const list = Array.isArray(tags) ? tags : tags.split(",");
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of list) {
    const t = String(raw).trim().replace(/^#/, "");
    if (!t) continue;
    const key = t.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(t.slice(0, 40));
  }
  return out.slice(0, 15);
}

export function isSafeImageRef(url: string): boolean {
  const u = url.trim();
  if (u.startsWith("/") && !u.startsWith("//")) return true;
  return /^https:\/\//i.test(u);
}

async function assertSlugFree(slug: string, exceptId?: string) {
  const posts = await listBlogPosts();
  if (posts.some((p) => p.slug === slug && p.id !== exceptId)) {
    throw new ManualPostError(`The slug "${slug}" is already used by another blog post.`, 409);
  }
  if (getLibraryItems().some((item) => item.slug === slug)) {
    throw new ManualPostError(`The slug "${slug}" is already used by a library article on /blog.`, 409);
  }
}

function validateStatus(status: BlogPostStatus | undefined, scheduledAt: string | null | undefined) {
  if (status && !["draft", "scheduled", "published"].includes(status)) {
    throw new ManualPostError("Invalid status");
  }
  if (status === "scheduled") {
    if (!scheduledAt) throw new ManualPostError("scheduledAt is required for scheduled posts");
    if (Number.isNaN(new Date(scheduledAt).getTime())) throw new ManualPostError("Invalid scheduledAt");
    if (new Date(scheduledAt).getTime() < Date.now() - 60_000) {
      throw new ManualPostError("scheduledAt must be in the future");
    }
  }
}

function validateBody(markdown: string) {
  if (markdown.length > MAX_BODY_CHARS) {
    throw new ManualPostError("Body is too long.");
  }
  const issues = findMarkdownImageIssues(markdown);
  const missingAlt = issues.filter((i) => i.reason === "missing-alt");
  if (missingAlt.length) {
    throw new ManualPostError(
      `Every image in the body needs alt text. Missing on line${missingAlt.length > 1 ? "s" : ""} ${missingAlt
        .map((i) => i.line)
        .join(", ")}.`
    );
  }
  const unsafe = issues.filter((i) => i.reason === "unsafe-url");
  if (unsafe.length) {
    throw new ManualPostError(`Image URLs in the body must be site paths or http(s) URLs (line ${unsafe[0].line}).`);
  }
}

/** Build a brand-new manual BlogPost (not saved yet). */
export async function buildManualPost(input: ManualPostInput, createdBy?: string): Promise<BlogPost> {
  const title = input.title?.trim() ?? "";
  if (!title) throw new ManualPostError("Title is required");
  const body = input.bodyMarkdown ?? "";
  if (!body.trim()) throw new ManualPostError("Body is required");
  validateBody(body);

  const status: BlogPostStatus = input.status ?? "draft";
  validateStatus(status, input.scheduledAt);

  let slug = input.slug?.trim() ? slugifyBlog(input.slug) : "";
  if (input.slug?.trim() && !SLUG_PATTERN.test(slug)) {
    throw new ManualPostError("Slug can only contain lowercase letters, numbers and hyphens.");
  }
  if (slug) {
    await assertSlugFree(slug);
  } else {
    const taken = new Set([
      ...(await listBlogPosts()).map((p) => p.slug),
      ...getLibraryItems().map((i) => i.slug),
    ]);
    const base = slugifyBlog(title) || `post-${Date.now()}`;
    slug = base;
    let n = 1;
    while (taken.has(slug)) slug = `${base}-${n++}`;
  }

  const image = input.image?.trim() || DEFAULT_COVER;
  if (!isSafeImageRef(image)) {
    throw new ManualPostError("Cover image must be a site path (/...) or an https URL.");
  }

  const now = new Date().toISOString();
  const scheduledAt = status === "scheduled" ? input.scheduledAt ?? null : null;
  const description = input.description?.trim() ?? "";

  return {
    id: `manual-${slug}-${Date.now()}`,
    slug,
    title,
    description,
    summary: input.summary?.trim() || description,
    duration: estimateMarkdownDuration(body),
    level: input.level ?? "Beginner",
    audience: input.audience ?? "all",
    type: input.type ?? "Guide",
    featured: false,
    image,
    author: "Verlin Labs",
    publishedAt: status === "scheduled" ? scheduledAt! : now,
    updatedAt: now,
    tags: normaliseTags(input.tags) ?? [],
    sections: markdownToSections(body, title),
    bodyMarkdown: body,
    keyTakeaway: input.keyTakeaway?.trim() ?? "",
    relatedSlugs: [],
    status,
    scheduledAt,
    sequenceId: "manual",
    sequenceLabel: "Manually authored",
    generatedBy: "manual",
    createdAt: now,
    createdBy,
  };
}

/** Apply manual-editor fields to an existing post (any origin: ai/template/manual). */
export async function applyManualEdit(existing: BlogPost, input: ManualPostInput): Promise<BlogPost> {
  const now = new Date().toISOString();
  const next: BlogPost = { ...existing, updatedAt: now };

  if (input.title !== undefined) {
    if (!input.title.trim()) throw new ManualPostError("Title cannot be empty");
    next.title = input.title.trim();
  }
  if (input.slug !== undefined && input.slug.trim()) {
    const slug = slugifyBlog(input.slug);
    if (!SLUG_PATTERN.test(slug)) {
      throw new ManualPostError("Slug can only contain lowercase letters, numbers and hyphens.");
    }
    if (slug !== existing.slug) {
      await assertSlugFree(slug, existing.id);
      next.slug = slug;
    }
  }
  if (input.description !== undefined) next.description = input.description.trim();
  if (input.summary !== undefined) next.summary = input.summary.trim();
  if (input.tags !== undefined) next.tags = normaliseTags(input.tags) ?? [];
  if (input.keyTakeaway !== undefined) next.keyTakeaway = input.keyTakeaway.trim();
  if (input.image !== undefined && input.image.trim()) {
    if (!isSafeImageRef(input.image)) {
      throw new ManualPostError("Cover image must be a site path (/...) or an https URL.");
    }
    next.image = input.image.trim();
  }
  if (input.bodyMarkdown !== undefined) {
    const body = input.bodyMarkdown;
    if (!body.trim()) throw new ManualPostError("Body cannot be empty");
    validateBody(body);
    next.bodyMarkdown = body;
    // Keep legacy sections in sync (plain-text fallback for other consumers).
    const derived = markdownToSections(body, next.title);
    if (derived.length) next.sections = derived;
    next.duration = estimateMarkdownDuration(body);
  }
  return next;
}

/** Fields in a PATCH body that belong to the manual editor (body/content edits). */
export const MANUAL_EDIT_FIELDS = [
  "slug",
  "bodyMarkdown",
  "tags",
  "image",
  "keyTakeaway",
] as const;

export function hasManualEditFields(body: Record<string, unknown>): boolean {
  return MANUAL_EDIT_FIELDS.some((k) => body[k] !== undefined);
}

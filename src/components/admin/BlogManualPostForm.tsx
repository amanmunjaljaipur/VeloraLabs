"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";
import type { BlogPost } from "@/lib/blog/types";
import {
  Eye,
  ImagePlus,
  Link2,
  Loader2,
  PenLine,
  Upload,
  X,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";

interface BlogManualPostFormProps {
  /** Post being edited, or null to write a new post. */
  editingPost: BlogPost | null;
  onCancelEdit: () => void;
  onSaved: () => Promise<void> | void;
}

type Status = "draft" | "scheduled" | "published";

interface UploadResponse {
  ok?: boolean;
  url?: string;
  error?: string;
}

function slugifyClient(input: string): string {
  let slug = input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
  if (slug.length === 72 && slug.includes("-")) slug = slug.replace(/-[^-]*$/, "");
  return slug.replace(/-+$/g, "");
}

/**
 * Lenient version used while typing in the slug field: same character rules
 * (lowercase a-z, 0-9, single hyphens) but keeps one trailing hyphen so the
 * user can type "mental-model". The final slug is cleaned by slugifyClient on save.
 */
function slugifyTyping(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+/g, "")
    .slice(0, 72);
}

function toLocalInput(iso: string | null | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function defaultScheduleLocal(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  d.setHours(9, 0, 0, 0);
  return toLocalInput(d.toISOString());
}

/** Convert legacy sections to Markdown (client-side mirror of sectionsToMarkdown). */
function sectionsToMarkdownClient(post: BlogPost): string {
  const blocks: string[] = [];
  for (const s of post.sections ?? []) {
    if (s.title?.trim()) blocks.push(`## ${s.title.trim()}`);
    for (const p of s.paragraphs ?? []) if (p.trim()) blocks.push(p.trim());
    if (s.bullets?.length) blocks.push(s.bullets.map((b) => `- ${b}`).join("\n"));
    if (s.table) {
      blocks.push(
        [
          `| ${s.table.headers.join(" | ")} |`,
          `| ${s.table.headers.map(() => "---").join(" | ")} |`,
          ...s.table.rows.map((r) => `| ${r.join(" | ")} |`),
        ].join("\n")
      );
    }
    if (s.cta) blocks.push(`${s.cta.text} [${s.cta.label}](${s.cta.href})`);
  }
  return blocks.join("\n\n");
}

/** Parse a .md draft that starts with TITLE:/EXCERPT:/TAGS: header lines. */
function parseDraftFile(text: string): { title?: string; excerpt?: string; tags?: string; body: string } {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const out: { title?: string; excerpt?: string; tags?: string; body: string } = { body: "" };
  let i = 0;
  while (i < lines.length) {
    const m = /^(TITLE|EXCERPT|META DESCRIPTION|DESCRIPTION|TAGS)\s*:\s*(.*)$/i.exec(lines[i]);
    if (!m) break;
    const key = m[1].toUpperCase();
    if (key === "TITLE") out.title = m[2].trim();
    else if (key === "TAGS") out.tags = m[2].trim();
    else out.excerpt = m[2].trim();
    i++;
  }
  out.body = lines.slice(i).join("\n").trim();
  return out;
}

const inputCls = "w-full rounded-xl border border-border bg-background px-3 py-2.5";

export function BlogManualPostForm({ editingPost, onCancelEdit, onSaved }: BlogManualPostFormProps) {
  const { toast } = useToast();
  const [title, setTitle] = useState(editingPost?.title ?? "");
  const [slug, setSlug] = useState(editingPost?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(editingPost));
  const [excerpt, setExcerpt] = useState(editingPost?.description ?? "");
  const [body, setBody] = useState(() =>
    editingPost
      ? editingPost.bodyMarkdown?.trim()
        ? editingPost.bodyMarkdown
        : sectionsToMarkdownClient(editingPost)
      : ""
  );
  const [tags, setTags] = useState((editingPost?.tags ?? []).join(", "));
  const [cover, setCover] = useState(editingPost?.image ?? "");
  const [coverUrlInput, setCoverUrlInput] = useState("");
  const [keyTakeaway, setKeyTakeaway] = useState(editingPost?.keyTakeaway ?? "");
  const [status, setStatus] = useState<Status>(editingPost?.status ?? "draft");
  const [scheduledLocal, setScheduledLocal] = useState(() =>
    editingPost?.scheduledAt ? toLocalInput(editingPost.scheduledAt) : defaultScheduleLocal()
  );
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [previewHtml, setPreviewHtml] = useState<string | null>(null);

  // Inline image dialog
  const [imageDialogOpen, setImageDialogOpen] = useState(false);
  const [inlineAlt, setInlineAlt] = useState("");
  const [inlineUrl, setInlineUrl] = useState("");
  const [inlineFile, setInlineFile] = useState<File | null>(null);
  const [inlineBusy, setInlineBusy] = useState(false);

  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const coverFileRef = useRef<HTMLInputElement>(null);
  const draftFileRef = useRef<HTMLInputElement>(null);
  const selectionRef = useRef<{ start: number; end: number } | null>(null);

  const isEditing = Boolean(editingPost);


  const displaySlug = slugTouched ? slug : slugifyClient(title);
  const effectiveSlug = slugifyClient(displaySlug);
  const wordCount = useMemo(() => body.split(/\s+/).filter(Boolean).length, [body]);

  function resetForm() {
    setTitle("");
    setSlug("");
    setSlugTouched(false);
    setExcerpt("");
    setBody("");
    setTags("");
    setCover("");
    setCoverUrlInput("");
    setKeyTakeaway("");
    setStatus("draft");
    setShowPreview(false);
    setPreviewHtml(null);
  }

  async function uploadImage(opts: { file?: File; url?: string }): Promise<string> {
    let res: Response;
    if (opts.file) {
      const form = new FormData();
      form.append("file", opts.file);
      if (effectiveSlug) form.append("slug", effectiveSlug);
      res = await fetch("/api/admin/blog/upload", { method: "POST", body: form });
    } else {
      res = await fetch("/api/admin/blog/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: opts.url, slug: effectiveSlug || undefined }),
      });
    }
    const data = (await res.json().catch(() => ({}))) as UploadResponse;
    if (!res.ok || !data.url) throw new Error(data.error || "Image upload failed");
    return data.url;
  }

  async function handleCoverFile(file: File | undefined) {
    if (!file) return;
    setUploadingCover(true);
    try {
      const url = await uploadImage({ file });
      setCover(url);
      toast("Cover image uploaded", "success");
    } catch (e) {
      toast(e instanceof Error ? e.message : "Cover upload failed", "error");
    } finally {
      setUploadingCover(false);
      if (coverFileRef.current) coverFileRef.current.value = "";
    }
  }

  async function handleCoverUrl() {
    const url = coverUrlInput.trim();
    if (!url) return;
    if (url.startsWith("/") && !url.startsWith("//")) {
      setCover(url);
      setCoverUrlInput("");
      return;
    }
    setUploadingCover(true);
    try {
      const stored = await uploadImage({ url });
      setCover(stored);
      setCoverUrlInput("");
      toast("Cover image imported from URL", "success");
    } catch (e) {
      toast(e instanceof Error ? e.message : "Could not import that URL", "error");
    } finally {
      setUploadingCover(false);
    }
  }

  function openInlineDialog() {
    const el = bodyRef.current;
    selectionRef.current = el ? { start: el.selectionStart, end: el.selectionEnd } : null;
    setInlineAlt("");
    setInlineUrl("");
    setInlineFile(null);
    setImageDialogOpen(true);
  }

  function insertAtCursor(snippet: string) {
    const sel = selectionRef.current;
    const start = sel?.start ?? body.length;
    const end = sel?.end ?? body.length;
    const before = body.slice(0, start);
    const after = body.slice(end);
    const lead = before && !before.endsWith("\n\n") ? (before.endsWith("\n") ? "\n" : "\n\n") : "";
    const trail = after && !after.startsWith("\n\n") ? (after.startsWith("\n") ? "\n" : "\n\n") : "";
    const next = `${before}${lead}${snippet}${trail}${after}`;
    setBody(next);
    requestAnimationFrame(() => {
      const el = bodyRef.current;
      if (!el) return;
      const pos = (before + lead + snippet).length;
      el.focus();
      el.setSelectionRange(pos, pos);
    });
  }

  async function handleInsertInlineImage() {
    const alt = inlineAlt.trim();
    if (!alt) {
      toast("Alt text is required for images in the body", "error");
      return;
    }
    if (!inlineFile && !inlineUrl.trim()) {
      toast("Choose a file or paste an image URL", "error");
      return;
    }
    setInlineBusy(true);
    try {
      let url: string;
      if (inlineFile) {
        url = await uploadImage({ file: inlineFile });
      } else if (inlineUrl.trim().startsWith("/") && !inlineUrl.trim().startsWith("//")) {
        url = inlineUrl.trim();
      } else {
        url = await uploadImage({ url: inlineUrl.trim() });
      }
      const safeAlt = alt.replace(/[[\]]/g, "");
      insertAtCursor(`![${safeAlt}](${url})`);
      setImageDialogOpen(false);
      toast("Image inserted into the body", "success");
    } catch (e) {
      toast(e instanceof Error ? e.message : "Image upload failed", "error");
    } finally {
      setInlineBusy(false);
    }
  }

  async function handleDraftFile(file: File | undefined) {
    if (!file) return;
    const text = await file.text();
    const parsed = parseDraftFile(text);
    if (parsed.title) {
      setTitle(parsed.title);
      if (!slugTouched) setSlug("");
    }
    if (parsed.excerpt) setExcerpt(parsed.excerpt);
    if (parsed.tags) setTags(parsed.tags);
    setBody(parsed.body || text);
    toast("Draft loaded into the form - review before saving", "success");
    if (draftFileRef.current) draftFileRef.current.value = "";
  }

  async function togglePreview() {
    if (showPreview) {
      setShowPreview(false);
      return;
    }
    try {
      const res = await fetch("/api/admin/blog/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ markdown: body }),
      });
      const data = (await res.json().catch(() => ({}))) as { html?: string };
      if (!res.ok) throw new Error("preview failed");
      setPreviewHtml(data.html ?? "");
      setShowPreview(true);
    } catch {
      toast("Preview failed", "error");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return toast("Title is required", "error");
    if (!body.trim()) return toast("Body is required", "error");
    if (!excerpt.trim()) return toast("Excerpt / meta description is required", "error");

    const payload: Record<string, unknown> = {
      title: title.trim(),
      slug: effectiveSlug || undefined,
      description: excerpt.trim(),
      summary: excerpt.trim(),
      bodyMarkdown: body,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      image: cover || undefined,
      keyTakeaway: keyTakeaway.trim(),
    };

    setSaving(true);
    try {
      let res: Response;
      if (editingPost) {
        // Status changes stay with the pipeline buttons; only content is edited here.
        res = await fetch(`/api/admin/blog/${editingPost.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        payload.status = status;
        if (status === "scheduled") {
          const d = new Date(scheduledLocal);
          if (Number.isNaN(d.getTime())) {
            toast("Invalid schedule date/time", "error");
            return;
          }
          payload.scheduledAt = d.toISOString();
        }
        res = await fetch("/api/admin/blog/manual", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }
      const data = (await res.json().catch(() => ({}))) as { post?: BlogPost; error?: string };
      if (!res.ok) {
        toast(data.error || "Save failed", "error");
        return;
      }
      toast(
        editingPost
          ? "Post updated"
          : status === "published"
            ? "Manual post published"
            : status === "scheduled"
              ? "Manual post scheduled"
              : "Manual post saved as draft",
        "success"
      );
      if (editingPost) onCancelEdit();
      resetForm();
      await onSaved();
    } catch {
      toast("Save failed", "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card className="space-y-5 p-5 md:p-6" data-testid="blog-manual-form">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <PenLine className="h-5 w-5 text-accent-teal" />
          <h2 className="text-lg font-semibold">
            {isEditing ? `Edit post: ${editingPost?.title}` : "Write post manually"}
          </h2>
          <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-text-secondary">
            Super Admin
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            ref={draftFileRef}
            type="file"
            accept=".md,.markdown,.txt,text/markdown,text/plain"
            className="hidden"
            onChange={(e) => void handleDraftFile(e.target.files?.[0])}
          />
          <Button type="button" variant="secondary" size="sm" onClick={() => draftFileRef.current?.click()}>
            <Upload className="mr-1 h-3.5 w-3.5" />
            Load .md draft
          </Button>
          {isEditing ? (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => {
                onCancelEdit();
                resetForm();
              }}
            >
              <X className="mr-1 h-3.5 w-3.5" />
              Cancel edit
            </Button>
          ) : null}
        </div>
      </div>

      <p className="text-sm text-text-secondary">
        Write a post yourself in Markdown, add a cover image and pictures inside the post. It is saved to
        the same blog store as Gen AI posts, so it appears on /blog, gets its SEO tags from the excerpt and
        cover, and is listed in the sitemap once published.
      </p>

      <form onSubmit={(e) => void handleSubmit(e)} className="space-y-5">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block text-xs font-medium text-text-secondary">Title *</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              maxLength={160}
              placeholder="What Is a Mental Model for AI?"
              className={inputCls}
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-xs font-medium text-text-secondary">Slug</span>
            <div className="flex items-center gap-1">
              <span className="text-xs text-text-muted">/blog/</span>
              <input
                value={displaySlug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(slugifyTyping(e.target.value));
                }}
                onBlur={() => {
                  if (slugTouched) setSlug(slugifyClient(slug));
                }}
                placeholder="auto-generated from title"
                className={`${inputCls} font-mono text-xs`}
              />
            </div>
            {isEditing && editingPost && effectiveSlug !== editingPost.slug ? (
              <span className="mt-1 block text-xs text-amber-700 dark:text-amber-300">
                Changing the slug changes the public URL. Old links to /blog/{editingPost.slug} will stop working.
              </span>
            ) : null}
          </label>
        </div>

        <label className="block text-sm">
          <span className="mb-1 flex items-center justify-between text-xs font-medium text-text-secondary">
            <span>Excerpt / meta description *</span>
            <span className={excerpt.length > 160 ? "text-amber-700" : "text-text-muted"}>
              {excerpt.length}/160
            </span>
          </span>
          <textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            rows={2}
            required
            placeholder="One or two sentences shown in Google results, social previews and under the title."
            className={inputCls}
          />
        </label>

        <fieldset className="space-y-3 rounded-xl border border-border p-4">
          <legend className="px-1 text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary">
            Cover image (also the social / OG image)
          </legend>
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative aspect-[1200/630] w-full overflow-hidden rounded-xl border border-border bg-muted sm:w-64">
              {cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={cover} alt="Cover preview" className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-text-muted">
                  Default cover will be used
                </div>
              )}
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <input
                  ref={coverFileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                  className="hidden"
                  onChange={(e) => void handleCoverFile(e.target.files?.[0])}
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  disabled={uploadingCover}
                  onClick={() => coverFileRef.current?.click()}
                >
                  {uploadingCover ? (
                    <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Upload className="mr-1 h-3.5 w-3.5" />
                  )}
                  Upload from file
                </Button>
              </div>
              <div className="flex gap-2">
                <input
                  value={coverUrlInput}
                  onChange={(e) => setCoverUrlInput(e.target.value)}
                  placeholder="…or paste an image URL (https://… or /images/…)"
                  className={inputCls}
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  disabled={uploadingCover || !coverUrlInput.trim()}
                  onClick={() => void handleCoverUrl()}
                  className="shrink-0 whitespace-nowrap"
                >
                  <Link2 className="mr-1 h-3.5 w-3.5" />
                  Use URL
                </Button>
              </div>
              {cover ? (
                <p className="break-all font-mono text-[11px] text-text-muted">
                  {cover}{" "}
                  <button type="button" className="ml-1 underline" onClick={() => setCover("")}>
                    remove
                  </button>
                </p>
              ) : null}
              <p className="text-xs text-text-muted">
                JPG, PNG, WebP, GIF or AVIF, up to 4 MB. Images are resized and stored with the blog images.
              </p>
            </div>
          </div>
        </fieldset>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-text-secondary">Body (Markdown) *</span>
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="secondary" size="sm" onClick={openInlineDialog}>
                <ImagePlus className="mr-1 h-3.5 w-3.5" />
                Insert image
              </Button>
              <Button type="button" variant="secondary" size="sm" onClick={() => void togglePreview()}>
                <Eye className="mr-1 h-3.5 w-3.5" />
                {showPreview ? "Back to editor" : "Preview"}
              </Button>
            </div>
          </div>

          {imageDialogOpen ? (
            <div className="space-y-3 rounded-xl border border-accent-teal/40 bg-accent-teal/5 p-4">
              <p className="text-sm font-medium">Insert image into body</p>
              <label className="block text-sm">
                <span className="mb-1 block text-xs font-medium text-text-secondary">
                  Alt text * (describe the image for readers and Google)
                </span>
                <input
                  value={inlineAlt}
                  onChange={(e) => setInlineAlt(e.target.value)}
                  placeholder="Diagram: AI answer as a map of its training data"
                  className={inputCls}
                />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="mb-1 block text-xs font-medium text-text-secondary">Upload file</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                    onChange={(e) => setInlineFile(e.target.files?.[0] ?? null)}
                    className="block w-full text-xs"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1 block text-xs font-medium text-text-secondary">…or paste image URL</span>
                  <input
                    value={inlineUrl}
                    onChange={(e) => setInlineUrl(e.target.value)}
                    disabled={Boolean(inlineFile)}
                    placeholder="https://…"
                    className={inputCls}
                  />
                </label>
              </div>
              <div className="flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  disabled={inlineBusy || !inlineAlt.trim()}
                  loading={inlineBusy}
                  onClick={() => void handleInsertInlineImage()}
                >
                  Insert ![alt](image)
                </Button>
                <Button type="button" variant="secondary" size="sm" onClick={() => setImageDialogOpen(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : null}

          {showPreview ? (
            <div
              className="blog-markdown min-h-[320px] rounded-xl border border-border bg-background p-4 md:p-6"
              dangerouslySetInnerHTML={{ __html: previewHtml ?? "" }}
            />
          ) : (
            <textarea
              ref={bodyRef}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={22}
              required
              spellCheck
              placeholder={"Intro paragraph…\n\n## Section heading\n\nParagraph with **bold** and a [link](/free-session).\n\n- Bullet one\n- Bullet two"}
              className={`${inputCls} font-mono text-sm leading-relaxed`}
            />
          )}
          <p className="text-xs text-text-muted">
            {wordCount} words · Markdown: ## headings, **bold**, - lists, 1. numbered lists, [links](/path),
            ![alt](image). Every image needs alt text.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block text-xs font-medium text-text-secondary">Tags (comma separated)</span>
            <input
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="AI education, mental models, RAG"
              className={inputCls}
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-xs font-medium text-text-secondary">
              Key takeaway (optional box at the end)
            </span>
            <input
              value={keyTakeaway}
              onChange={(e) => setKeyTakeaway(e.target.value)}
              placeholder="One sentence readers should remember"
              className={inputCls}
            />
          </label>
        </div>

        {!isEditing ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1 block text-xs font-medium text-text-secondary">Publish mode</span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as Status)}
                className={inputCls}
              >
                <option value="draft">Save as draft</option>
                <option value="scheduled">Schedule date &amp; time</option>
                <option value="published">Publish now</option>
              </select>
            </label>
            {status === "scheduled" ? (
              <label className="block text-sm">
                <span className="mb-1 block text-xs font-medium text-text-secondary">Schedule (local time)</span>
                <input
                  type="datetime-local"
                  required
                  value={scheduledLocal}
                  onChange={(e) => setScheduledLocal(e.target.value)}
                  className={inputCls}
                />
              </label>
            ) : null}
          </div>
        ) : (
          <p className="text-xs text-text-muted">
            Status: <span className="font-semibold uppercase">{editingPost?.status}</span>. Use the buttons in
            the posts pipeline to publish or schedule.
          </p>
        )}

        <Button type="submit" disabled={saving} loading={saving}>
          <PenLine className="mr-1.5 h-4 w-4" />
          {isEditing
            ? "Save changes"
            : status === "published"
              ? "Publish post"
              : status === "scheduled"
                ? "Schedule post"
                : "Save draft"}
        </Button>
      </form>
    </Card>
  );
}

import { requireSuperAdmin } from "@/lib/cms/admin-auth";
import {
  BlogImageError,
  fetchRemoteImage,
  MAX_BLOG_IMAGE_BYTES,
  storeBlogImage,
} from "@/lib/blog/manual-images";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 30;

/**
 * Super Admin image upload for the Blog Studio "Write post manually" form.
 * - multipart/form-data with `file` (and optional `slug`) → stores the file
 * - application/json { url, slug? } → downloads the remote image and stores a copy
 * Images are normalised to WebP (max 1600px) and saved to Vercel Blob under
 * blog-images/manual/ - the same place Gen AI blog covers live - and served
 * through /api/media/... so they work with next/image and OG tags.
 */
export async function POST(req: NextRequest) {
  const session = await requireSuperAdmin();
  if (!session) return NextResponse.json({ error: "Forbidden - Super Admin only" }, { status: 403 });

  try {
    const contentType = req.headers.get("content-type") ?? "";
    let input: Buffer;
    let slug: string | undefined;

    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      const file = form.get("file");
      slug = typeof form.get("slug") === "string" ? String(form.get("slug")) : undefined;
      if (!(file instanceof File)) {
        return NextResponse.json({ error: "No file provided" }, { status: 400 });
      }
      if (file.size > MAX_BLOG_IMAGE_BYTES) {
        return NextResponse.json({ error: "Image is too large (max 4 MB)." }, { status: 413 });
      }
      input = Buffer.from(await file.arrayBuffer());
    } else {
      const body = (await req.json().catch(() => ({}))) as { url?: string; slug?: string };
      if (!body.url?.trim()) {
        return NextResponse.json({ error: "Provide a file or an image url" }, { status: 400 });
      }
      slug = body.slug;
      input = await fetchRemoteImage(body.url.trim());
    }

    const stored = await storeBlogImage(input, slug);
    return NextResponse.json({ ok: true, ...stored }, { status: 201 });
  } catch (error) {
    if (error instanceof BlogImageError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    const message = error instanceof Error ? error.message : "Upload failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

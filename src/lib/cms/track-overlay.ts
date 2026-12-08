import fs from "fs";
import path from "path";
import { readCmsJson, readCmsText } from "@/lib/cms/store";
import { SCHOOLS_ONLY } from "@/lib/tracks";

const CONTENT_DIR = path.join(process.cwd(), "content");

/**
 * Schools-only content variants live next to the originals as `<name>.schools.<ext>`
 * (e.g. content/home-content.schools.json). While only the student track is active
 * (src/lib/tracks.ts) the variant is served; the original file is untouched, so turning
 * the other tracks back on restores the multi-audience copy with no content changes.
 */
function schoolsVariant(filename: string): string | null {
  if (!SCHOOLS_ONLY) return null;
  const ext = path.extname(filename);
  const variant = `${filename.slice(0, -ext.length)}.schools${ext}`;
  return fs.existsSync(path.join(CONTENT_DIR, variant)) ? variant : null;
}

export function readCmsJsonForTracks<T>(filename: string): T {
  return readCmsJson<T>(schoolsVariant(filename) ?? filename);
}

export function readCmsTextForTracks(filename: string): string {
  return readCmsText(schoolsVariant(filename) ?? filename);
}

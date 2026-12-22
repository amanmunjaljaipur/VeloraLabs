import { ensureRuntimeSchema, getSql, isDatabaseConfigured } from "@/lib/db/postgres";

/**
 * Key/value document store for all former Blob JSON files
 * (avatar-*, marketing-*, user-roles, etc.). One row per filename.
 * Binary media is NOT stored here — use Google Drive or Blob media keys.
 */

export async function getRuntimeDoc(filename: string): Promise<string | null> {
  if (!isDatabaseConfigured()) return null;
  try {
    await ensureRuntimeSchema();
    const client = getSql();
    if (!client) return null;
    const rows = await client`
      SELECT content FROM runtime_docs WHERE filename = ${filename} LIMIT 1
    `;
    const row = rows[0] as { content?: string } | undefined;
    return typeof row?.content === "string" ? row.content : null;
  } catch (error) {
    console.error(`[db/runtime-docs] get failed for ${filename}:`, error);
    return null;
  }
}

export async function putRuntimeDoc(filename: string, content: string): Promise<boolean> {
  if (!isDatabaseConfigured()) return false;
  try {
    await ensureRuntimeSchema();
    const client = getSql();
    if (!client) return false;
    await client`
      INSERT INTO runtime_docs (filename, content, updated_at)
      VALUES (${filename}, ${content}, NOW())
      ON CONFLICT (filename) DO UPDATE
      SET content = EXCLUDED.content,
          updated_at = NOW()
    `;
    return true;
  } catch (error) {
    console.error(`[db/runtime-docs] put failed for ${filename}:`, error);
    return false;
  }
}

/** Insert only when no row exists (never overwrites). Returns true when a row was inserted. */
export async function putRuntimeDocIfMissing(filename: string, content: string): Promise<boolean> {
  if (!isDatabaseConfigured()) return false;
  try {
    await ensureRuntimeSchema();
    const client = getSql();
    if (!client) return false;
    const rows = await client`
      INSERT INTO runtime_docs (filename, content, updated_at)
      VALUES (${filename}, ${content}, NOW())
      ON CONFLICT (filename) DO NOTHING
      RETURNING filename
    `;
    return rows.length > 0;
  } catch (error) {
    console.error("[db/runtime-docs] insert-if-missing failed for " + filename + ":", error);
    return false;
  }
}

export async function listRuntimeDocFilenames(prefix = ""): Promise<string[]> {
  if (!isDatabaseConfigured()) return [];
  try {
    await ensureRuntimeSchema();
    const client = getSql();
    if (!client) return [];
    const rows = prefix
      ? await client`
          SELECT filename FROM runtime_docs
          WHERE filename LIKE ${prefix + "%"}
          ORDER BY filename ASC
        `
      : await client`SELECT filename FROM runtime_docs ORDER BY filename ASC`;
    return (rows as { filename: string }[]).map((r) => r.filename).filter(Boolean);
  } catch (error) {
    console.error("[db/runtime-docs] list failed:", error);
    return [];
  }
}

export async function deleteRuntimeDoc(filename: string): Promise<boolean> {
  if (!isDatabaseConfigured()) return false;
  try {
    await ensureRuntimeSchema();
    const client = getSql();
    if (!client) return false;
    await client`DELETE FROM runtime_docs WHERE filename = ${filename}`;
    return true;
  } catch (error) {
    console.error(`[db/runtime-docs] delete failed for ${filename}:`, error);
    return false;
  }
}

export type RuntimeDocRead =
  | { status: "found"; content: string }
  | { status: "missing" }
  | { status: "error"; error: unknown };

/**
 * Like getRuntimeDoc, but tells a missing row apart from a failed read, so
 * callers that merge with git content never mistake an outage for "no saved copy".
 */
export async function readRuntimeDoc(filename: string): Promise<RuntimeDocRead> {
  if (!isDatabaseConfigured()) return { status: "missing" };
  try {
    await ensureRuntimeSchema();
    const client = getSql();
    if (!client) return { status: "error", error: new Error("No database client") };
    const rows = await client`
      SELECT content FROM runtime_docs WHERE filename = ${filename} LIMIT 1
    `;
    const row = rows[0] as { content?: string } | undefined;
    return typeof row?.content === "string"
      ? { status: "found", content: row.content }
      : { status: "missing" };
  } catch (error) {
    console.error(`[db/runtime-docs] read failed for ${filename}:`, error);
    return { status: "error", error };
  }
}

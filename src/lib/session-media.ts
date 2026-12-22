import {
  isVercelRuntimeEnv,
  readDurableJsonSnapshot,
  readGitContentFile,
  writeJsonFileAsync,
  writeRuntimeFileRaw,
} from "@/lib/data-store";

/**
 * Session videos and documents (paid course lessons).
 *
 * Sources, merged per session id:
 *  1. The git-tracked content/session-videos.json and content/session-documents.json
 *     (paid-course day uploads are committed there).
 *  2. The durable copy (Postgres, or Blob when no database) written by admin edits.
 *
 * The durable copy wins for any session it contains; sessions that exist only in
 * git are kept. So an empty durable copy ("{}") never hides the committed days,
 * and a session that exists only in the durable copy is never dropped.
 *
 * Call prepareSessionMedia() before any read, and prepareSessionMediaForWrite()
 * before any admin change. Writes persist the merged result and are refused when
 * the durable copy could not be read, so a stored copy is never overwritten blind.
 */

export const SESSION_VIDEOS_FILE = "session-videos.json";
export const SESSION_DOCUMENTS_FILE = "session-documents.json";
const SESSION_MEDIA_FILES = [SESSION_VIDEOS_FILE, SESSION_DOCUMENTS_FILE] as const;

type JsonObject = Record<string, unknown>;

interface FileState {
  /** Durable store could not be read on the last refresh. */
  durableUnreadable: boolean;
  lastRefreshAt: number;
  inFlight: Promise<void> | null;
}

const REFRESH_TTL_MS = 15_000;
const states = new Map<string, FileState>();

function stateFor(filename: string): FileState {
  let state = states.get(filename);
  if (!state) {
    state = { durableUnreadable: false, lastRefreshAt: 0, inFlight: null };
    states.set(filename, state);
  }
  return state;
}

function parseObject(raw: string | null): JsonObject | null {
  if (raw == null) return null;
  try {
    const parsed = JSON.parse(raw.replace(/^\uFEFF/, ""));
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as JsonObject)
      : null;
  } catch {
    return null;
  }
}

function readGitObject(filename: string): JsonObject {
  return parseObject(readGitContentFile(filename)) ?? {};
}

async function refreshFile(filename: string): Promise<void> {
  const state = stateFor(filename);
  const snapshot = await readDurableJsonSnapshot(filename);
  const git = readGitObject(filename);
  const gitOnly = () => writeRuntimeFileRaw(filename, `${JSON.stringify(git, null, 2)}\n`);

  if (snapshot.status === "error") {
    state.durableUnreadable = true;
    console.error(
      `[session-media] Could not read the saved copy of ${filename}; showing the repo copy. Admin saves are blocked until it can be read.`
    );
    gitOnly();
    return;
  }

  if (snapshot.status === "found") {
    const durable = parseObject(snapshot.content);
    if (durable == null) {
      // Unparseable saved copy: do not trust it for writes.
      state.durableUnreadable = true;
      gitOnly();
      return;
    }
    state.durableUnreadable = false;
    writeRuntimeFileRaw(filename, `${JSON.stringify({ ...git, ...durable }, null, 2)}\n`);
    return;
  }

  // No saved copy (or no durable store): the repo copy is the source of truth.
  state.durableUnreadable = false;
  gitOnly();
}

async function refreshFileCached(filename: string, force: boolean): Promise<void> {
  const state = stateFor(filename);
  if (state.inFlight) return state.inFlight;
  if (!force && Date.now() - state.lastRefreshAt < REFRESH_TTL_MS) return;
  const promise = refreshFile(filename)
    .catch((error) => {
      state.durableUnreadable = true;
      console.error(`[session-media] refresh failed for ${filename}:`, error);
    })
    .finally(() => {
      state.lastRefreshAt = Date.now();
      state.inFlight = null;
    });
  state.inFlight = promise;
  return promise;
}

/** Load session videos/documents (database copy merged over the repo copy). */
export async function prepareSessionMedia(): Promise<void> {
  if (!isVercelRuntimeEnv()) return;
  await Promise.all(SESSION_MEDIA_FILES.map((file) => refreshFileCached(file, false)));
}

export class SessionMediaWriteBlockedError extends Error {
  constructor() {
    super(
      "Saved session data could not be read right now, so this change was not saved (to avoid overwriting stored data). Please try again in a minute."
    );
    this.name = "SessionMediaWriteBlockedError";
  }
}

/** Refresh, then make sure saving cannot overwrite a stored copy we failed to read. */
export async function prepareSessionMediaForWrite(filename: string): Promise<void> {
  if (!isVercelRuntimeEnv()) return;
  await refreshFileCached(filename, true);
  if (stateFor(filename).durableUnreadable) {
    throw new SessionMediaWriteBlockedError();
  }
}

/** Persist a session media file locally and to the durable store (awaited). */
export async function writeSessionMediaFile(filename: string, data: unknown): Promise<void> {
  await writeJsonFileAsync(filename, data, "{}");
  stateFor(filename).lastRefreshAt = Date.now();
}

export function isSessionMediaWriteBlockedError(error: unknown): boolean {
  return error instanceof SessionMediaWriteBlockedError;
}

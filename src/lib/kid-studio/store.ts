import crypto from "crypto";
import { isDatabaseConfigured } from "@/lib/db/postgres";
import {
  deleteRuntimeDoc,
  getRuntimeDoc,
  putRuntimeDoc,
} from "@/lib/db/runtime-docs";
import type {
  KidStudioProjectRecord,
  KidStudioProjectSummary,
  StudioLevelId,
} from "./types";

const PROJECT_DOC_PREFIX = "kid-studio/projects/";
const OWNER_INDEX_PREFIX = "kid-studio/owners/";

export function isKidStudioStorageAvailable(): boolean {
  return isDatabaseConfigured();
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function ownerIndexKey(email: string): string {
  const hash = crypto
    .createHash("sha256")
    .update(normalizeEmail(email))
    .digest("hex")
    .slice(0, 32);
  return `${OWNER_INDEX_PREFIX}${hash}.json`;
}

function projectDocKey(id: string): string {
  return `${PROJECT_DOC_PREFIX}${id}.json`;
}

export function isValidProjectId(id: string): boolean {
  return /^[a-z0-9]{8,24}$/.test(id);
}

function generateProjectId(): string {
  return crypto.randomBytes(8).toString("hex").slice(0, 12);
}

function generateShareToken(): string {
  return crypto.randomBytes(18).toString("base64url");
}

export function verifyShareToken(
  project: KidStudioProjectRecord,
  candidate: string | null | undefined
): boolean {
  if (!candidate || !project.shareToken) return false;
  const a = Buffer.from(project.shareToken, "utf8");
  const b = Buffer.from(candidate.trim(), "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function buildProjectSharePath(project: KidStudioProjectRecord): string {
  return `/kid-studio/p/${project.id}?share=${encodeURIComponent(project.shareToken)}`;
}

export function toProjectSummary(
  project: KidStudioProjectRecord
): KidStudioProjectSummary {
  return {
    id: project.id,
    title: project.title,
    level: project.level,
    published: project.published,
    sharePath: buildProjectSharePath(project),
    updatedAt: project.updatedAt,
  };
}

async function readOwnerIndex(email: string): Promise<string[]> {
  const raw = await getRuntimeDoc(ownerIndexKey(email));
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === "string" && isValidProjectId(item));
    }
  } catch {
    // ignore corrupt index
  }
  return [];
}

async function writeOwnerIndex(email: string, ids: string[]): Promise<boolean> {
  const unique = Array.from(new Set(ids)).slice(0, 100);
  return putRuntimeDoc(ownerIndexKey(email), JSON.stringify(unique));
}

export async function getKidStudioProject(
  id: string
): Promise<KidStudioProjectRecord | null> {
  if (!isKidStudioStorageAvailable() || !isValidProjectId(id)) return null;
  const raw = await getRuntimeDoc(projectDocKey(id));
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as KidStudioProjectRecord;
    if (!parsed || typeof parsed.id !== "string" || typeof parsed.html !== "string") {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function listKidStudioProjectsForOwner(
  email: string
): Promise<KidStudioProjectSummary[]> {
  if (!isKidStudioStorageAvailable()) return [];
  const ids = await readOwnerIndex(email);
  if (ids.length === 0) return [];
  const records = await Promise.all(ids.map((id) => getKidStudioProject(id)));
  const normalized = normalizeEmail(email);
  return records
    .filter(
      (r): r is KidStudioProjectRecord =>
        r !== null && normalizeEmail(r.ownerEmail) === normalized
    )
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .map(toProjectSummary);
}

export async function saveKidStudioProject(input: {
  id?: string;
  title: string;
  level: StudioLevelId;
  html: string;
  ownerEmail: string;
  ownerName: string;
  published: boolean;
}): Promise<KidStudioProjectRecord | null> {
  if (!isKidStudioStorageAvailable()) return null;

  const normalizedEmail = normalizeEmail(input.ownerEmail);
  const now = new Date().toISOString();

  let existing: KidStudioProjectRecord | null = null;
  if (input.id && isValidProjectId(input.id)) {
    const candidate = await getKidStudioProject(input.id);
    if (candidate && normalizeEmail(candidate.ownerEmail) === normalizedEmail) {
      existing = candidate;
    }
  }

  const record: KidStudioProjectRecord = {
    id: existing?.id ?? generateProjectId(),
    title: input.title.trim().slice(0, 80) || "Untitled Project",
    level: input.level,
    html: input.html,
    ownerEmail: normalizedEmail,
    ownerName: input.ownerName.trim().slice(0, 60) || "Verlin Labs Student",
    shareToken: existing?.shareToken ?? generateShareToken(),
    published: input.published,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };

  const saved = await putRuntimeDoc(projectDocKey(record.id), JSON.stringify(record));
  if (!saved) return null;

  const existingIds = await readOwnerIndex(normalizedEmail);
  if (!existingIds.includes(record.id)) {
    await writeOwnerIndex(normalizedEmail, [record.id, ...existingIds]);
  }

  return record;
}

export async function deleteKidStudioProject(
  id: string,
  ownerEmail: string
): Promise<boolean> {
  if (!isKidStudioStorageAvailable() || !isValidProjectId(id)) return false;
  const project = await getKidStudioProject(id);
  if (!project) return false;
  if (normalizeEmail(project.ownerEmail) !== normalizeEmail(ownerEmail)) {
    return false;
  }

  const deleted = await deleteRuntimeDoc(projectDocKey(id));
  if (!deleted) return false;

  const ids = await readOwnerIndex(ownerEmail);
  await writeOwnerIndex(
    ownerEmail,
    ids.filter((item) => item !== id)
  );
  return true;
}

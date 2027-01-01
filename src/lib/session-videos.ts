import { readJsonFile } from "@/lib/data-store";
import {
  SESSION_VIDEOS_FILE,
  prepareSessionMediaForWrite,
  restoreCommittedHindiVideos,
  writeSessionMediaFile,
} from "@/lib/session-media";
import {
  getAllCourseTracks,
  getCourseTrack,
  type AudienceSlug,
  type CourseDay,
} from "@/lib/content";
import {
  AI_BUILDERS_COURSE_PATH,
  buildAiBuildersSessionId,
  getAiBuildersCourse,
  getAiBuildersDay,
  parseAiBuildersSessionId,
} from "@/lib/ai-builders";
import { extractYouTubeId } from "@/lib/youtube";

export interface SessionVideoRecord {
  /** YouTube fields are absent when the lesson video is hosted on Google Drive. */
  youtubeUrl?: string;
  youtubeId?: string;
  /** Google Drive file id, played with https://drive.google.com/file/d/<id>/preview */
  driveFileId?: string;
  driveUrl?: string;
  /** Optional Hindi version of the same lesson, hosted on Google Drive. */
  hindiDriveFileId?: string;
  updatedAt: string;
  updatedBy: string;
}

export interface SessionMeta {
  id: string;
  audience: AudienceSlug;
  courseSlug?: "ai-builders";
  courseBackHref?: string;
  courseBackLabel?: string;
  day: number;
  title: string;
  description: string;
  phaseTitle: string;
  anchor?: string;
  outcome?: string;
  handsOnBuild?: string;
  homework?: string;
}

type SessionVideosConfig = Record<string, SessionVideoRecord>;

const VIDEOS_FILE = SESSION_VIDEOS_FILE;

function readVideosFile(): SessionVideosConfig {
  // Also covers runtime copies hydrated directly from the durable store.
  return restoreCommittedHindiVideos(readJsonFile<SessionVideosConfig>(VIDEOS_FILE, "{}"));
}

async function writeVideosFile(videos: SessionVideosConfig): Promise<void> {
  await writeSessionMediaFile(VIDEOS_FILE, videos);
}

export function buildSessionId(audience: AudienceSlug, day: number): string {
  return `${audience}-day-${day}`;
}

export function parseSessionId(sessionId: string): { audience: AudienceSlug; day: number } | null {
  const match = sessionId.match(/^(students|engineers|professionals)-day-(\d+)$/);
  if (!match) return null;
  return {
    audience: match[1] as AudienceSlug,
    day: Number.parseInt(match[2], 10),
  };
}

export function getSessionMeta(sessionId: string): SessionMeta | null {
  const aiBuildersParsed = parseAiBuildersSessionId(sessionId);
  if (aiBuildersParsed) {
    const found = getAiBuildersDay(aiBuildersParsed.day);
    if (!found) return null;
    return {
      id: sessionId,
      audience: "students",
      courseSlug: "ai-builders",
      courseBackHref: `${AI_BUILDERS_COURSE_PATH}#curriculum`,
      courseBackLabel: "AI Builders (Level 2)",
      day: found.day.day,
      title: found.day.title,
      description: found.day.description,
      phaseTitle: found.phaseTitle,
      anchor: found.day.anchor,
      outcome: found.day.outcome,
      handsOnBuild: found.day.handsOnBuild,
      homework: found.day.homework,
    };
  }

  const parsed = parseSessionId(sessionId);
  if (!parsed) return null;

  const course = getCourseTrack(parsed.audience);
  for (const phase of course.phases) {
    const day = phase.days.find((d) => d.day === parsed.day);
    if (day) {
      return {
        id: sessionId,
        audience: parsed.audience,
        day: parsed.day,
        title: day.title,
        description: day.description,
        phaseTitle: phase.title,
      };
    }
  }
  return null;
}

export function getAllSessionMetas(): SessionMeta[] {
  const sessions: SessionMeta[] = [];
  for (const { slug, course } of getAllCourseTracks()) {
    for (const phase of course.phases) {
      for (const day of phase.days) {
        sessions.push({
          id: buildSessionId(slug, day.day),
          audience: slug,
          day: day.day,
          title: day.title,
          description: day.description,
          phaseTitle: phase.title,
        });
      }
    }
  }
  const aiBuilders = getAiBuildersCourse();
  for (const phase of aiBuilders.phases) {
    for (const day of phase.days) {
      sessions.push({
        id: buildAiBuildersSessionId(day.day),
        audience: "students",
        courseSlug: "ai-builders",
        courseBackHref: `${AI_BUILDERS_COURSE_PATH}#curriculum`,
        courseBackLabel: "AI Builders (Level 2)",
        day: day.day,
        title: day.title,
        description: day.description,
        phaseTitle: phase.title,
        anchor: day.anchor,
        outcome: day.outcome,
        handsOnBuild: day.handsOnBuild,
        homework: day.homework,
      });
    }
  }
  return sessions.sort((a, b) => a.id.localeCompare(b.id));
}

export function getSessionVideo(sessionId: string): SessionVideoRecord | null {
  const videos = readVideosFile();
  return videos[sessionId] ?? null;
}

export function getAllSessionVideos(): SessionVideosConfig {
  return readVideosFile();
}

export async function setSessionVideo(
  sessionId: string,
  youtubeUrl: string,
  updatedBy: string
): Promise<SessionVideoRecord> {
  await prepareSessionMediaForWrite(VIDEOS_FILE);
  const youtubeId = extractYouTubeId(youtubeUrl);
  if (!youtubeId) {
    throw new Error("Invalid YouTube URL");
  }

  const videos = readVideosFile();
  const record: SessionVideoRecord = {
    youtubeUrl: youtubeUrl.trim(),
    youtubeId,
    updatedAt: new Date().toISOString(),
    updatedBy,
  };
  videos[sessionId] = record;
  await writeVideosFile(videos);
  return record;
}

export async function removeSessionVideo(sessionId: string): Promise<boolean> {
  await prepareSessionMediaForWrite(VIDEOS_FILE);
  const videos = readVideosFile();
  if (!(sessionId in videos)) return false;
  delete videos[sessionId];
  await writeVideosFile(videos);
  return true;
}

export function getDayFromCourse(audience: AudienceSlug, dayNumber: number): CourseDay | null {
  const course = getCourseTrack(audience);
  for (const phase of course.phases) {
    const day = phase.days.find((d) => d.day === dayNumber);
    if (day) return day;
  }
  return null;
}
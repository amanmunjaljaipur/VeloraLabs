import aiBuildersData from "../../content/courses-ai-builders.json";

export interface AiBuildersDay {
  day: number;
  title: string;
  description: string;
  anchor: string;
  outcome: string;
  handsOnBuild: string;
  homework: string;
  topics: string[];
}

export interface AiBuildersPhase {
  title: string;
  days: AiBuildersDay[];
}

export interface AiBuildersCourse {
  slug: string;
  title: string;
  levelLabel: string;
  subtitle: string;
  prerequisite: string;
  description: string;
  pricingNote: string;
  duration: string;
  format: string;
  outcomes: string[];
  phases: AiBuildersPhase[];
}

export const AI_BUILDERS_COURSE_PATH = "/courses/ai-builders";
export const AI_BUILDERS_SESSION_PREFIX = "ai-builders-day-";

export function getAiBuildersCourse(): AiBuildersCourse {
  return aiBuildersData as AiBuildersCourse;
}

export function buildAiBuildersSessionId(day: number): string {
  return `${AI_BUILDERS_SESSION_PREFIX}${day}`;
}

export function parseAiBuildersSessionId(sessionId: string): { day: number } | null {
  const match = sessionId.match(/^ai-builders-day-(\d+)$/);
  if (!match) return null;
  const day = Number.parseInt(match[1], 10);
  if (!Number.isFinite(day) || day < 1) return null;
  return { day };
}

export function getAiBuildersDay(dayNumber: number): {
  phaseTitle: string;
  day: AiBuildersDay;
} | null {
  const course = getAiBuildersCourse();
  for (const phase of course.phases) {
    const found = phase.days.find((d) => d.day === dayNumber);
    if (found) {
      return { phaseTitle: phase.title, day: found };
    }
  }
  return null;
}

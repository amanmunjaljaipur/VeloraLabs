import type { AudienceSlug } from "@/lib/content";

const AUDIENCE_TRACK_ALT: Record<AudienceSlug, string> = {
  students:
    "AI training for school students - Verlin Labs mental models and live learning illustration",
  engineers:
    "Verlin Labs AI learning illustration",
  professionals:
    "Verlin Labs AI learning session illustration",
};

export function audienceTrackImageAlt(slug: AudienceSlug, title?: string): string {
  return title
    ? `${title} - Verlin Labs AI training program`
    : AUDIENCE_TRACK_ALT[slug];
}

export function libraryCoverAlt(title: string, type?: string): string {
  const kind = type?.toLowerCase() === "guide" ? "AI guide" : "AI article";
  return `${title} - Verlin Labs ${kind} cover image`;
}

const SESSION_AGENDA_IMAGE_ALT: Record<string, string> = {
  "/images/online-class-welcome.jpg":
    "School student waving hello to classmates on a video call during an online class welcome",
  "/images/student-mind-map.jpg":
    "School student connecting colourful idea cards into a mind map on a whiteboard",
  "/images/student-ai-ideas.jpg":
    "School student exploring AI ideas on a tablet, with friendly recommendation, chatbot and image recognition icons",
  "/images/students-image-sorter.jpg":
    "Two school students holding up cat and dog picture cards while a laptop sorts the pictures into groups",
  "/images/student-question-online-class.jpg":
    "School student raising a hand to ask a question in a live online class on a laptop",
};

export function sessionAgendaImageAlt(segmentTitle: string, image?: string): string {
  if (image && SESSION_AGENDA_IMAGE_ALT[image]) return SESSION_AGENDA_IMAGE_ALT[image];
  return `${segmentTitle} - Verlin Labs free AI intro session segment`;
}

export const SITE_IMAGE_ALT = {
  hero:
    "Verlin Labs AI training hero - neural network visualization for clarity-first learning",
  contact:
    "Contact Verlin Labs - book a free AI session, ask about the student course or enquire about school workshops",
  freeSessionWorkshop:
    "Free 2-hour AI intro session at Verlin Labs - live online workshop with instructor",
  coursesHeader:
    "Verlin Labs AI course - live online AI learning for school students in Classes 6-12",
  homeFreeSession:
    "Book a free Verlin Labs AI session - calm live online learning with mental models",
} as const;
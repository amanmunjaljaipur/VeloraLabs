import type { ChatAction, ChatFlowId } from "@/lib/chat/types";

export const CHAT_ACTIONS = {
  book: { label: "Book a Free Live Session", kind: "flow", target: "book" },
  bookDemo: { label: "Book Free Demo", kind: "flow", target: "book" },
  course: { label: "Start Free Course", kind: "flow", target: "course" },
  hindi: {
    label: "Watch Hindi Playlist",
    kind: "link",
    target: "https://www.youtube.com/playlist?list=PLAbn-UpFExVA",
  },
  english: {
    label: "Watch English Playlist",
    kind: "link",
    target: "https://www.youtube.com/playlist?list=PLDTsVSb3toC8",
  },
  school: { label: "Request a School Workshop", kind: "flow", target: "school" },
  schoolsPage: { label: "For Schools", kind: "link", target: "/schools" },
  paid: { label: "Live Student Course (₹2,999)", kind: "flow", target: "paid" },
  contact: { label: "Contact Us", kind: "link", target: "/contact" },
} as const satisfies Record<string, ChatAction>;

export function isChatFlowId(value: string): value is ChatFlowId {
  return value === "book" || value === "course" || value === "school" || value === "paid";
}

/**
 * Pick 1-2 relevant next-step actions for a bot reply, based on what the
 * visitor asked (and the category of the FAQ entry, when known).
 */
export function pickChatActions(query: string, category?: string, answer?: string): ChatAction[] {
  const q = (query + " " + (category ?? "")).toLowerCase();
  const a = (answer ?? "").toLowerCase();

  if (/hindi|hinglish/.test(q)) {
    return [CHAT_ACTIONS.hindi, CHAT_ACTIONS.book];
  }
  if (/school|workshop|principal|teacher|institution|cbse/.test(q)) {
    return [CHAT_ACTIONS.school, CHAT_ACTIONS.schoolsPage];
  }
  if (/price|pricing|fee|fees|cost|₹|rupee|paid|payment|refund|2999|2,999|how much|enrol|enroll/.test(q)) {
    return [CHAT_ACTIONS.bookDemo, CHAT_ACTIONS.paid];
  }
  if (/free course|lesson|video|playlist|youtube|self[- ]?paced|learn free/.test(q)) {
    return [CHAT_ACTIONS.course, CHAT_ACTIONS.book];
  }
  if (/book|slot|session|demo|schedule|timing|time|register|sign ?up/.test(q)) {
    return [CHAT_ACTIONS.book, CHAT_ACTIONS.course];
  }
  if (/contact|email|phone|whatsapp|reach/.test(q)) {
    return [CHAT_ACTIONS.contact, CHAT_ACTIONS.book];
  }
  if (/course|track|program|syllabus|curriculum|mentor|live class|certificate|batch/.test(q)) {
    return [CHAT_ACTIONS.paid, CHAT_ACTIONS.bookDemo];
  }
  if (/workshop/.test(a)) return [CHAT_ACTIONS.school, CHAT_ACTIONS.book];
  if (/₹|price|fee/.test(a)) return [CHAT_ACTIONS.bookDemo, CHAT_ACTIONS.paid];
  return [CHAT_ACTIONS.book, CHAT_ACTIONS.course];
}

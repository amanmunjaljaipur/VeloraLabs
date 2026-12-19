export interface ChatLink {
  label: string;
  href: string;
}

export interface KnowledgeEntry {
  id: string;
  question: string;
  answer: string;
  category: string;
  keywords: string[];
  alternateQuestions?: string[];
  links?: ChatLink[];
  bullets?: string[];
}

export interface ScoredEntry extends KnowledgeEntry {
  score: number;
}

export interface ChatbotIndex {
  version: number;
  model: string;
  builtAt: string;
  entries: Array<KnowledgeEntry & { embedding?: number[] }>;
}

/** Next-step button shown under a bot reply. */
export interface ChatAction {
  label: string;
  /** "flow" opens an in-chat step (book | course | school | paid); "link" navigates to target. */
  kind: "flow" | "link";
  target: string;
}

export type ChatFlowId = "book" | "course" | "school" | "paid";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  links?: ChatLink[];
  suggestions?: string[];
  actions?: ChatAction[];
}

export interface ChatResponse {
  answer: string;
  links?: ChatLink[];
  suggestions?: string[];
  actions?: ChatAction[];
  confidence: number;
  model?: string;
  provider?: string;
}

export interface ChatMenuQuestion {
  id: string;
  question: string;
}

export interface ChatMenuCategory {
  name: string;
  questions: ChatMenuQuestion[];
}

export interface ChatMenu {
  categories: ChatMenuCategory[];
  llmEnabled?: boolean;
  model?: string | null;
  provider?: string | null;
  modelLabel?: string | null;
}

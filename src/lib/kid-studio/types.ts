export type StudioLevelId = 1 | 2 | 3 | 4;

export interface StudioMission {
  id: string;
  level: StudioLevelId;
  title: string;
  summary: string;
  prompt: string;
  concepts: string[];
}

export interface StudioLevel {
  id: StudioLevelId;
  badge: string;
  title: string;
  subtitle: string;
  skills: string[];
  missions: StudioMission[];
}

export interface StudioChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  conceptsUsed?: string[];
  nextIdeas?: string[];
}

export interface StudioVersion {
  id: string;
  label: string;
  title: string;
  html: string;
  createdAt: string;
}

export interface KidStudioProjectRecord {
  id: string;
  title: string;
  level: StudioLevelId;
  html: string;
  ownerEmail: string;
  ownerName: string;
  shareToken: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface KidStudioProjectSummary {
  id: string;
  title: string;
  level: StudioLevelId;
  published: boolean;
  sharePath: string;
  updatedAt: string;
}

export interface GenerateStudioResponse {
  reply: string;
  title: string;
  html: string;
  conceptsUsed: string[];
  nextIdeas: string[];
  provider?: string;
}

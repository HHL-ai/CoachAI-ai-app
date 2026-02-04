// ===== Chat Types =====

export interface Attachment {
  id: string;
  name: string;
  type: string; // MIME type
  size: number;
  dataUrl: string; // base64 data URL for display
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  attachments?: Attachment[];
}

export interface ChatRequest {
  message: string;
  sessionId: string;
  attachments?: { name: string; type: string; data: string }[];
}

export interface ChatResponse {
  output: string; // Field is "output" — confirmed via live n8n webhook test
}

// ===== Gamification Types =====

export interface Level {
  name: string;
  minXP: number;
  maxXP: number;
  tier: number;
}

export interface TopicBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  keywords: string[];
  threshold: number;
  unlocked: boolean;
  progress: number;
}

export interface GamificationState {
  totalMessages: number;
  xp: number;
  currentLevel: Level;
  dailyStreak: number;
  lastActiveDate: string; // "YYYY-MM-DD"
  topicBadges: TopicBadge[];
  sessionId: string;
}

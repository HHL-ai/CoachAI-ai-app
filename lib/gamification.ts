import { Level, TopicBadge } from "./types";

// ===== Constants =====

export const STORAGE_KEY = "coachai-gamification";
export const SESSION_KEY = "coachai-session-id";

export const XP_PER_MESSAGE = 10;
export const XP_STREAK_BONUS = 5;
export const XP_LONG_MESSAGE_BONUS = 5;
export const LONG_MESSAGE_THRESHOLD = 100;

// ===== Level Definitions =====

export const LEVELS: Level[] = [
  { tier: 1, name: "Curious Beginner", minXP: 0, maxXP: 50 },
  { tier: 2, name: "Prompt Apprentice", minXP: 50, maxXP: 120 },
  { tier: 3, name: "Workflow Tinkerer", minXP: 120, maxXP: 220 },
  { tier: 4, name: "Automation Builder", minXP: 220, maxXP: 360 },
  { tier: 5, name: "Agent Designer", minXP: 360, maxXP: 550 },
  { tier: 6, name: "AI Strategist", minXP: 550, maxXP: 800 },
  { tier: 7, name: "Systems Architect", minXP: 800, maxXP: 1120 },
  { tier: 8, name: "Automation Sage", minXP: 1120, maxXP: 1520 },
  { tier: 9, name: "AI Virtuoso", minXP: 1520, maxXP: 2000 },
  { tier: 10, name: "Agentic Grandmaster", minXP: 2000, maxXP: 9999 },
];

// ===== Topic Badge Definitions =====

export const TOPIC_BADGE_DEFINITIONS: Omit<TopicBadge, "unlocked" | "progress">[] = [
  {
    id: "prompt-engineer",
    name: "Prompt Engineer",
    description: "Discussed prompt engineering techniques",
    icon: "\u270D\uFE0F",
    keywords: [
      "prompt",
      "prompting",
      "system prompt",
      "few-shot",
      "chain of thought",
      "instruction",
    ],
    threshold: 3,
  },
  {
    id: "workflow-builder",
    name: "Workflow Builder",
    description: "Explored workflow and automation concepts",
    icon: "\u2699\uFE0F",
    keywords: [
      "workflow",
      "n8n",
      "automation",
      "trigger",
      "webhook",
      "node",
      "integrate",
    ],
    threshold: 3,
  },
  {
    id: "agent-architect",
    name: "Agent Architect",
    description: "Dove into AI agent design",
    icon: "\uD83E\uDD16",
    keywords: [
      "agent",
      "agentic",
      "tool use",
      "tool call",
      "function calling",
      "reasoning",
      "react agent",
    ],
    threshold: 3,
  },
  {
    id: "llm-explorer",
    name: "LLM Explorer",
    description: "Learned about language models",
    icon: "\uD83E\uDDE0",
    keywords: [
      "llm",
      "language model",
      "gpt",
      "claude",
      "openai",
      "token",
      "context window",
      "fine-tune",
    ],
    threshold: 3,
  },
  {
    id: "debug-detective",
    name: "Debug Detective",
    description: "Investigated and solved problems",
    icon: "\uD83D\uDD0D",
    keywords: [
      "debug",
      "error",
      "fix",
      "issue",
      "problem",
      "bug",
      "not working",
      "broken",
    ],
    threshold: 3,
  },
  {
    id: "strategy-thinker",
    name: "Strategy Thinker",
    description: "Discussed architecture and strategy",
    icon: "\u265F\uFE0F",
    keywords: [
      "architecture",
      "strategy",
      "design",
      "pattern",
      "best practice",
      "scale",
      "production",
    ],
    threshold: 3,
  },
  {
    id: "data-wrangler",
    name: "Data Wrangler",
    description: "Worked with data and APIs",
    icon: "\uD83D\uDCCA",
    keywords: [
      "data",
      "api",
      "json",
      "database",
      "transform",
      "parse",
      "schema",
      "endpoint",
    ],
    threshold: 3,
  },
  {
    id: "deep-diver",
    name: "Deep Diver",
    description: "Asked 20+ questions in total",
    icon: "\uD83C\uDFCA",
    keywords: [], // Triggered by message count, not keywords
    threshold: 20,
  },
];

// ===== Pure Functions =====

export function calculateXPForMessage(
  message: string,
  hasStreak: boolean
): number {
  let xp = XP_PER_MESSAGE;
  if (hasStreak) xp += XP_STREAK_BONUS;
  if (message.length > LONG_MESSAGE_THRESHOLD) xp += XP_LONG_MESSAGE_BONUS;
  return xp;
}

export function getLevelForXP(xp: number): Level {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].minXP) return LEVELS[i];
  }
  return LEVELS[0];
}

export function getXPProgress(xp: number, level: Level): number {
  const xpInLevel = xp - level.minXP;
  const xpNeeded = level.maxXP - level.minXP;
  return Math.min(Math.round((xpInLevel / xpNeeded) * 100), 100);
}

export function getNextLevel(currentLevel: Level): Level | null {
  const nextTier = currentLevel.tier + 1;
  return LEVELS.find((l) => l.tier === nextTier) ?? null;
}

export function calculateStreak(
  lastActiveDate: string | null,
  currentStreak: number
): { newStreak: number; isNewDay: boolean } {
  const today = new Date().toISOString().split("T")[0];

  if (!lastActiveDate) {
    return { newStreak: 1, isNewDay: true };
  }

  if (lastActiveDate === today) {
    return { newStreak: currentStreak, isNewDay: false };
  }

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split("T")[0];

  if (lastActiveDate === yesterdayStr) {
    return { newStreak: currentStreak + 1, isNewDay: true };
  }

  // Streak broken
  return { newStreak: 1, isNewDay: true };
}

export function checkBadgeProgress(
  badges: TopicBadge[],
  userMessage: string,
  totalMessages: number
): TopicBadge[] {
  const lowerMessage = userMessage.toLowerCase();

  return badges.map((badge) => {
    if (badge.unlocked) return badge;

    // Special case: Deep Diver is based on total messages
    if (badge.id === "deep-diver") {
      const newProgress = totalMessages;
      return {
        ...badge,
        progress: newProgress,
        unlocked: newProgress >= badge.threshold,
      };
    }

    // Keyword-based badges
    const hasMatch = badge.keywords.some((kw) => lowerMessage.includes(kw));
    if (!hasMatch) return badge;

    const newProgress = badge.progress + 1;
    return {
      ...badge,
      progress: newProgress,
      unlocked: newProgress >= badge.threshold,
    };
  });
}

export function createInitialBadges(): TopicBadge[] {
  return TOPIC_BADGE_DEFINITIONS.map((b) => ({
    ...b,
    unlocked: false,
    progress: 0,
  }));
}

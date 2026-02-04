"use client";

import { ChatContainer } from "@/components/chat/chat-container";
import { GamificationPanel } from "@/components/gamification/gamification-panel";
import { useGamification } from "@/hooks/use-gamification";
import { useChat } from "@/hooks/use-chat";

export default function Home() {
  const gamification = useGamification();
  const chat = useChat(gamification.sessionId, gamification.processMessage);

  // Prevent rendering until localStorage is hydrated
  if (!gamification.isHydrated) {
    return (
      <div className="flex h-dvh items-center justify-center bg-background">
        <div className="w-8 h-8 rounded-full border-2 border-border border-t-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex h-dvh bg-background">
      {/* Main chat area */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="border-b border-border px-5 py-3.5 bg-card flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-ember-light flex items-center justify-center flex-shrink-0">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-primary"
            >
              <path d="M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 0 1-10 0c0-1 .5-2 1-3 .5 2 2 3 3-1 0-1 1-2 1-5Z" />
              <path d="M10 15.5c1 .5 2 .5 3 0" />
            </svg>
          </div>
          <div>
            <h1 className="text-sm font-semibold text-foreground leading-tight">
              CoachAI
            </h1>
            <p className="text-[11px] text-muted-foreground leading-tight">
              Your AI coaching companion
            </p>
          </div>
        </header>

        <ChatContainer
          messages={chat.messages}
          isLoading={chat.isLoading}
          error={chat.error}
          onSend={chat.sendMessage}
        />
      </main>

      {/* Gamification sidebar */}
      <GamificationPanel
        level={gamification.currentLevel}
        xp={gamification.xp}
        xpProgress={gamification.xpProgress}
        nextLevel={gamification.nextLevel}
        streak={gamification.dailyStreak}
        totalMessages={gamification.totalMessages}
        badges={gamification.topicBadges}
        unlockedCount={gamification.unlockedBadgeCount}
        totalCount={gamification.totalBadgeCount}
        levelUpEvent={gamification.levelUpEvent}
        badgeUnlockEvent={gamification.badgeUnlockEvent}
      />
    </div>
  );
}

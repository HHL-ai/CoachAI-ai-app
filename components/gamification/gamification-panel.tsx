"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LevelBadge } from "./level-badge";
import { XPBar } from "./xp-bar";
import { StreakCounter } from "./streak-counter";
import { TopicBadges } from "./topic-badges";
import type { Level, TopicBadge } from "@/lib/types";

interface GamificationPanelProps {
  level: Level;
  xp: number;
  xpProgress: number;
  nextLevel: Level | null;
  streak: number;
  totalMessages: number;
  badges: TopicBadge[];
  unlockedCount: number;
  totalCount: number;
  levelUpEvent: string | null;
  badgeUnlockEvent: string | null;
}

function PanelContent({
  level,
  xp,
  xpProgress,
  nextLevel,
  streak,
  totalMessages,
  badges,
  unlockedCount,
  totalCount,
  levelUpEvent,
  badgeUnlockEvent,
}: GamificationPanelProps) {
  return (
    <div className="space-y-5">
      {/* Event notifications */}
      {levelUpEvent && (
        <div className="px-3 py-2.5 rounded-lg bg-primary/10 border border-primary/20 text-center animate-in fade-in slide-in-from-top-2 duration-300">
          <p className="text-xs font-medium text-primary">Level Up!</p>
          <p className="text-sm font-semibold text-foreground">{levelUpEvent}</p>
        </div>
      )}
      {badgeUnlockEvent && (
        <div className="px-3 py-2.5 rounded-lg bg-ember-subtle border border-primary/20 text-center animate-in fade-in slide-in-from-top-2 duration-300">
          <p className="text-xs font-medium text-primary">Badge Earned!</p>
          <p className="text-sm font-semibold text-foreground">{badgeUnlockEvent}</p>
        </div>
      )}

      {/* Level */}
      <LevelBadge level={level} totalMessages={totalMessages} />

      <Separator />

      {/* XP Progress */}
      <XPBar
        xp={xp}
        xpProgress={xpProgress}
        currentLevel={level}
        nextLevel={nextLevel}
      />

      <Separator />

      {/* Streak */}
      <StreakCounter streak={streak} />

      <Separator />

      {/* Badges */}
      <TopicBadges
        badges={badges}
        unlockedCount={unlockedCount}
        totalCount={totalCount}
      />
    </div>
  );
}

export function GamificationPanel(props: GamificationPanelProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-[300px] border-l border-border bg-card overflow-y-auto">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Your Progress
          </h2>
        </div>
        <div className="px-5 py-4">
          <PanelContent {...props} />
        </div>
      </aside>

      {/* Mobile floating button + sheet */}
      <div className="lg:hidden fixed bottom-20 right-4 z-50">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              className={cn(
                "w-11 h-11 rounded-full shadow-lg flex items-center justify-center",
                "bg-primary text-primary-foreground",
                "hover:bg-primary/90 active:scale-95 transition-all"
              )}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5C7 4 9 7 12 7s5-3 7.5-3a2.5 2.5 0 0 1 0 5H18" />
                <path d="M18 15h1.5a2.5 2.5 0 0 1 0 5C17 20 15 17 12 17s-5 3-7.5 3a2.5 2.5 0 0 1 0-5H6" />
                <line x1="12" x2="12" y1="7" y2="17" />
              </svg>
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[340px]">
            <SheetHeader>
              <SheetTitle className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Your Progress
              </SheetTitle>
            </SheetHeader>
            <div className="mt-4">
              <PanelContent {...props} />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}

"use client";

import type { Level } from "@/lib/types";

interface LevelBadgeProps {
  level: Level;
  totalMessages: number;
}

export function LevelBadge({ level, totalMessages }: LevelBadgeProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-11 h-11 rounded-xl bg-primary text-primary-foreground flex items-center justify-center text-lg font-bold flex-shrink-0">
        {level.tier}
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-foreground truncate">
          {level.name}
        </p>
        <p className="text-xs text-muted-foreground">
          {totalMessages} {totalMessages === 1 ? "message" : "messages"} sent
        </p>
      </div>
    </div>
  );
}

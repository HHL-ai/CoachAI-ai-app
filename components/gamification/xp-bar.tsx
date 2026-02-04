"use client";

import { Progress } from "@/components/ui/progress";
import type { Level } from "@/lib/types";

interface XPBarProps {
  xp: number;
  xpProgress: number;
  currentLevel: Level;
  nextLevel: Level | null;
}

export function XPBar({ xp, xpProgress, currentLevel, nextLevel }: XPBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <span className="text-xs font-medium text-foreground">
          {xp} <span className="text-muted-foreground">/ {currentLevel.maxXP} XP</span>
        </span>
        <span className="text-[11px] text-primary font-medium">
          +{xpProgress}%
        </span>
      </div>
      <Progress
        value={xpProgress}
        className="h-2 bg-border"
      />
      {nextLevel && (
        <p className="text-[11px] text-muted-foreground">
          Next: {nextLevel.name}
        </p>
      )}
    </div>
  );
}

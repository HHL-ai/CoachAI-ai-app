"use client";

import { cn } from "@/lib/utils";

interface StreakCounterProps {
  streak: number;
}

export function StreakCounter({ streak }: StreakCounterProps) {
  const hasStreak = streak > 0;
  const isHot = streak >= 3;
  const isOnFire = streak >= 7;

  return (
    <div className="flex items-center gap-2">
      <span className={cn("text-lg", !hasStreak && "grayscale opacity-50")}>
        {isOnFire ? "\uD83D\uDD25" : "\uD83D\uDD25"}
      </span>
      <div>
        {hasStreak ? (
          <p className={cn(
            "text-sm font-semibold",
            isHot ? "text-[#059669]" : "text-foreground"
          )}>
            {streak} day{streak !== 1 ? "s" : ""} streak{isOnFire ? "!" : ""}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Start your streak!
          </p>
        )}
        {!hasStreak && (
          <p className="text-[11px] text-muted-foreground/60">
            Chat daily to build a streak
          </p>
        )}
      </div>
    </div>
  );
}

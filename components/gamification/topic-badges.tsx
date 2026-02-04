"use client";

import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { TopicBadge } from "@/lib/types";

interface TopicBadgesProps {
  badges: TopicBadge[];
  unlockedCount: number;
  totalCount: number;
}

export function TopicBadges({ badges, unlockedCount, totalCount }: TopicBadgesProps) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-baseline justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Badges
        </span>
        <span className="text-[11px] text-muted-foreground">
          {unlockedCount}/{totalCount}
        </span>
      </div>
      <TooltipProvider delayDuration={300}>
        <div className="grid grid-cols-2 gap-2">
          {badges.map((badge) => (
            <Tooltip key={badge.id}>
              <TooltipTrigger asChild>
                <div
                  className={cn(
                    "flex items-center gap-2 px-2.5 py-2 rounded-lg border text-left transition-all cursor-default",
                    badge.unlocked
                      ? "border-primary/30 bg-ember-subtle"
                      : "border-dashed border-border bg-card opacity-60"
                  )}
                >
                  <span
                    className={cn(
                      "text-base flex-shrink-0",
                      !badge.unlocked && "grayscale"
                    )}
                  >
                    {badge.icon}
                  </span>
                  <div className="min-w-0">
                    <p
                      className={cn(
                        "text-[11px] font-medium truncate leading-tight",
                        badge.unlocked
                          ? "text-foreground"
                          : "text-muted-foreground"
                      )}
                    >
                      {badge.name}
                    </p>
                    {!badge.unlocked && (
                      <p className="text-[10px] text-muted-foreground/60">
                        {badge.progress}/{badge.threshold}
                      </p>
                    )}
                  </div>
                </div>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="text-xs max-w-[200px]">
                <p>{badge.description}</p>
                {badge.unlocked && (
                  <p className="text-primary font-medium mt-0.5">Unlocked!</p>
                )}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>
    </div>
  );
}

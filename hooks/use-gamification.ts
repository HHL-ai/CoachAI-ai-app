"use client";

import { useState, useEffect, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import { GamificationState, TopicBadge } from "@/lib/types";
import {
  LEVELS,
  STORAGE_KEY,
  SESSION_KEY,
  calculateXPForMessage,
  getLevelForXP,
  getXPProgress,
  getNextLevel,
  calculateStreak,
  checkBadgeProgress,
  createInitialBadges,
} from "@/lib/gamification";

function getInitialState(): GamificationState {
  return {
    totalMessages: 0,
    xp: 0,
    currentLevel: LEVELS[0],
    dailyStreak: 0,
    lastActiveDate: "",
    topicBadges: createInitialBadges(),
    sessionId: "",
  };
}

export function useGamification() {
  const [state, setState] = useState<GamificationState>(getInitialState());
  const [isHydrated, setIsHydrated] = useState(false);
  const [levelUpEvent, setLevelUpEvent] = useState<string | null>(null);
  const [badgeUnlockEvent, setBadgeUnlockEvent] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    let sessionId = localStorage.getItem(SESSION_KEY);

    if (!sessionId) {
      sessionId = uuidv4();
      localStorage.setItem(SESSION_KEY, sessionId);
    }

    if (stored) {
      try {
        const parsed = JSON.parse(stored) as GamificationState;
        parsed.sessionId = sessionId;
        parsed.currentLevel = getLevelForXP(parsed.xp);
        setState(parsed);
      } catch {
        setState((prev) => ({ ...prev, sessionId }));
      }
    } else {
      setState((prev) => ({ ...prev, sessionId }));
    }

    setIsHydrated(true);
  }, []);

  // Persist to localStorage on state change
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state, isHydrated]);

  // Auto-clear events after display
  useEffect(() => {
    if (levelUpEvent) {
      const timer = setTimeout(() => setLevelUpEvent(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [levelUpEvent]);

  useEffect(() => {
    if (badgeUnlockEvent) {
      const timer = setTimeout(() => setBadgeUnlockEvent(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [badgeUnlockEvent]);

  const processMessage = useCallback((message: string) => {
    setState((prev) => {
      const { newStreak } = calculateStreak(
        prev.lastActiveDate || null,
        prev.dailyStreak
      );

      const earnedXP = calculateXPForMessage(message, newStreak > 1);
      const newXP = prev.xp + earnedXP;
      const oldLevel = prev.currentLevel;
      const newLevel = getLevelForXP(newXP);
      const newMessageCount = prev.totalMessages + 1;

      const newBadges = checkBadgeProgress(
        prev.topicBadges,
        message,
        newMessageCount
      );

      // Detect level-up
      if (newLevel.tier > oldLevel.tier) {
        setLevelUpEvent(newLevel.name);
      }

      // Detect badge unlock
      const newlyUnlocked = newBadges.find(
        (b, i) => b.unlocked && !prev.topicBadges[i].unlocked
      );
      if (newlyUnlocked) {
        setBadgeUnlockEvent(newlyUnlocked.name);
      }

      const today = new Date().toISOString().split("T")[0];

      return {
        ...prev,
        totalMessages: newMessageCount,
        xp: newXP,
        currentLevel: newLevel,
        dailyStreak: newStreak,
        lastActiveDate: today,
        topicBadges: newBadges,
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    const sessionId = localStorage.getItem(SESSION_KEY) || uuidv4();
    const freshState = getInitialState();
    freshState.sessionId = sessionId;
    setState(freshState);
  }, []);

  return {
    ...state,
    isHydrated,
    levelUpEvent,
    badgeUnlockEvent,
    processMessage,
    resetProgress,
    xpProgress: getXPProgress(state.xp, state.currentLevel),
    nextLevel: getNextLevel(state.currentLevel),
    unlockedBadgeCount: state.topicBadges.filter((b) => b.unlocked).length,
    totalBadgeCount: state.topicBadges.length,
  };
}

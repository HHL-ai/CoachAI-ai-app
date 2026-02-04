"use client";

import { useState, useCallback, useRef } from "react";
import { v4 as uuidv4 } from "uuid";
import { ChatMessage, ChatResponse, Attachment } from "@/lib/types";

export function useChat(
  sessionId: string,
  onMessageSent?: (message: string) => void
) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback(
    async (content: string, attachments?: Attachment[]) => {
      const trimmed = content.trim();
      if (!trimmed && (!attachments || attachments.length === 0)) return;
      if (isLoading) return;

      const userMessage: ChatMessage = {
        id: uuidv4(),
        role: "user",
        content: trimmed,
        timestamp: Date.now(),
        attachments,
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);
      setError(null);

      if (trimmed) {
        onMessageSent?.(trimmed);
      }

      try {
        abortControllerRef.current = new AbortController();

        // Build message text — if there are attachments, append their names
        let messageForAI = trimmed;
        if (attachments && attachments.length > 0) {
          const fileNames = attachments.map((a) => a.name).join(", ");
          if (messageForAI) {
            messageForAI += `\n\n[Attached files: ${fileNames}]`;
          } else {
            messageForAI = `[Shared files: ${fileNames}]`;
          }
        }

        // Build request body
        const body: Record<string, unknown> = {
          message: messageForAI,
          sessionId,
        };

        // Include attachment data for images (base64)
        if (attachments && attachments.length > 0) {
          body.attachments = attachments.map((a) => ({
            name: a.name,
            type: a.type,
            data: a.dataUrl,
          }));
        }

        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
          signal: abortControllerRef.current.signal,
        });

        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }

        const data: ChatResponse = await response.json();

        const assistantMessage: ChatMessage = {
          id: uuidv4(),
          role: "assistant",
          content: data.output,
          timestamp: Date.now(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        setError("Failed to get a response. Please try again.");
      } finally {
        setIsLoading(false);
      }
    },
    [sessionId, isLoading, onMessageSent]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return { messages, isLoading, error, sendMessage, clearMessages };
}

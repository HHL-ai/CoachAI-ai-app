"use client";

import { useEffect, useRef } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChatMessage } from "./chat-message";
import { ChatInput } from "./chat-input";
import { TypingIndicator } from "./typing-indicator";
import type { ChatMessage as ChatMessageType, Attachment } from "@/lib/types";

interface ChatContainerProps {
  messages: ChatMessageType[];
  isLoading: boolean;
  error: string | null;
  onSend: (content: string, attachments?: Attachment[]) => void;
}

const SUGGESTED_QUESTIONS = [
  "What is an AI agent?",
  "How do I structure a good prompt?",
  "Help me design an n8n workflow",
];

export function ChatContainer({
  messages,
  isLoading,
  error,
  onSend,
}: ChatContainerProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages or loading state change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const isEmpty = messages.length === 0;

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <ScrollArea className="flex-1">
        <div className="py-4">
          {isEmpty ? (
            <WelcomeState onSend={onSend} />
          ) : (
            <div className="space-y-1">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isLoading && <TypingIndicator />}
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      {/* Error banner */}
      {error && (
        <div className="mx-4 mb-2 px-3 py-2 rounded-lg bg-destructive/10 text-destructive text-sm border border-destructive/20">
          {error}
        </div>
      )}

      <ChatInput onSend={onSend} isLoading={isLoading} />
    </div>
  );
}

function WelcomeState({ onSend }: { onSend: (content: string) => void }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 pt-[15vh] pb-8">
      {/* Ember glow icon */}
      <div className="w-12 h-12 rounded-2xl bg-ember-light flex items-center justify-center mb-5">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-primary"
        >
          <path d="M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 0 1-10 0c0-1 .5-2 1-3 .5 2 2 3 3-1 0-1 1-2 1-5Z" />
          <path d="M10 15.5c1 .5 2 .5 3 0" />
        </svg>
      </div>

      <h2 className="text-xl font-semibold text-foreground tracking-tight">
        What can I help you learn?
      </h2>
      <p className="text-sm text-muted-foreground mt-1.5 text-center max-w-sm leading-relaxed">
        Ask about AI, automation, prompt engineering, n8n workflows, or anything
        in between.
      </p>

      {/* Suggested questions */}
      <div className="flex flex-wrap gap-2 mt-6 justify-center max-w-md">
        {SUGGESTED_QUESTIONS.map((q) => (
          <button
            key={q}
            onClick={() => onSend(q)}
            className="px-3.5 py-2 rounded-xl text-sm border border-border bg-card text-foreground
                       hover:border-primary/30 hover:bg-ember-subtle
                       active:scale-[0.98]
                       transition-all duration-150 cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}

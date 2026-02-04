"use client";

import { useMemo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { cn } from "@/lib/utils";
import type { ChatMessage as ChatMessageType, Attachment } from "@/lib/types";

interface ChatMessageProps {
  message: ChatMessageType;
}

function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isImageType(type: string): boolean {
  return type.startsWith("image/");
}

function AttachmentDisplay({ attachment }: { attachment: Attachment }) {
  if (isImageType(attachment.type)) {
    return (
      <div className="mt-2 rounded-lg overflow-hidden max-w-[280px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={attachment.dataUrl}
          alt={attachment.name}
          className="w-full h-auto max-h-[240px] object-contain bg-black/5"
        />
        <div className="px-2 py-1 bg-black/5">
          <p className="text-[10px] text-muted-foreground truncate">
            {attachment.name}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-2 flex items-center gap-2.5 px-3 py-2 rounded-lg border border-border/50 bg-background/50 max-w-[240px]">
      <div className="w-8 h-8 rounded bg-secondary flex items-center justify-center flex-shrink-0">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-muted-foreground"
        >
          <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
          <path d="M14 2v4a2 2 0 0 0 2 2h4" />
        </svg>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-foreground truncate">
          {attachment.name}
        </p>
        <p className="text-[10px] text-muted-foreground">
          {formatFileSize(attachment.size)}
        </p>
      </div>
    </div>
  );
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";
  const time = useMemo(
    () => formatTime(message.timestamp),
    [message.timestamp]
  );
  const hasAttachments =
    message.attachments && message.attachments.length > 0;

  return (
    <div
      className={cn(
        "flex gap-3 px-4 py-1.5 group",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-semibold mt-1 select-none",
          isUser
            ? "bg-foreground text-background"
            : "bg-ember-light text-accent-foreground"
        )}
      >
        {isUser ? (
          "You"
        ) : (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 0 1-10 0c0-1 .5-2 1-3 .5 2 2 3 3-1 0-1 1-2 1-5Z" />
            <path d="M10 15.5c1 .5 2 .5 3 0" />
          </svg>
        )}
      </div>

      {/* Message content */}
      <div
        className={cn(
          "max-w-[75%] min-w-0",
          isUser ? "items-end" : "items-start"
        )}
      >
        <div
          className={cn(
            "rounded-2xl px-4 py-2.5 text-[0.9375rem] leading-relaxed",
            isUser
              ? "bg-foreground text-background rounded-tr-md"
              : "bg-secondary text-secondary-foreground rounded-tl-md"
          )}
        >
          {isUser ? (
            <>
              {message.content && (
                <p className="whitespace-pre-wrap break-words">
                  {message.content}
                </p>
              )}
              {hasAttachments &&
                message.attachments!.map((att) => (
                  <AttachmentDisplay key={att.id} attachment={att} />
                ))}
            </>
          ) : (
            <div className="chat-prose break-words">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
                components={{
                  a: ({ children, href, ...rest }) => (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      {...rest}
                    >
                      {children}
                    </a>
                  ),
                  pre: ({ children, ...rest }) => (
                    <pre className="relative" {...rest}>
                      {children}
                    </pre>
                  ),
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          )}
        </div>

        {/* Timestamp */}
        <p
          className={cn(
            "text-[11px] text-muted-foreground mt-1 px-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200",
            isUser ? "text-right" : "text-left"
          )}
        >
          {time}
        </p>
      </div>
    </div>
  );
}

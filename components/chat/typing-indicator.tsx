"use client";

export function TypingIndicator() {
  return (
    <div className="flex gap-3 px-4 py-1.5">
      {/* Avatar — matches AI message style */}
      <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center bg-ember-light text-accent-foreground mt-1">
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
      </div>

      {/* Dots */}
      <div className="bg-secondary rounded-2xl rounded-tl-md px-4 py-3.5 flex items-center gap-1.5">
        <span className="typing-dot w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
        <span className="typing-dot w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
        <span className="typing-dot w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
      </div>
    </div>
  );
}

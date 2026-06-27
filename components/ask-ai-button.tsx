"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";

export function AskAiButton() {
  return (
    <Link
      href="/assistant"
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-primary py-3 pl-4 pr-5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-all hover:scale-105 hover:bg-primary/90 active:scale-95"
    >
      <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-accent/20">
        <Sparkles className="h-4 w-4 text-accent" />
        <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
        </span>
      </span>
      Ask AI
    </Link>
  );
}

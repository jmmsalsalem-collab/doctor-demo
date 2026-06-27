"use client";

import { useEffect, useRef, useState } from "react";
import { useChat } from "ai/react";
import { MessageCircle, X, Send, Stethoscope, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SUGGESTIONS = [
  "I've had a headache for 3 days — should I be worried?",
  "What's the difference between a cold and the flu?",
  "Do I need an appointment for a rash?",
  "How often should I get a checkup?",
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    append,
    isLoading,
    error,
  } = useChat({
    api: "/api/chat",
    initialMessages: [
      {
        id: "welcome",
        role: "assistant",
        content:
          "Hi, I'm Clara, ClearHealth's AI health assistant. 👋 I can help you understand symptoms, explain conditions in plain language, and figure out whether to book a visit.\n\nI share general information only — not medical advice — so please see a ClearHealth doctor for diagnosis and treatment. How can I help today?",
      },
    ],
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, open]);

  return (
    <>
      {/* Floating launcher */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open health assistant"
        className={cn(
          "fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-105 active:scale-95",
          open && "scale-0 opacity-0"
        )}
      >
        <MessageCircle className="h-6 w-6" />
        <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-accent" />
        </span>
      </button>

      {/* Chat panel */}
      <div
        className={cn(
          "fixed bottom-0 right-0 z-50 flex h-[88vh] w-full flex-col overflow-hidden border border-border bg-background shadow-2xl transition-all duration-200 sm:bottom-5 sm:right-5 sm:h-[600px] sm:w-[400px] sm:rounded-2xl",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
              <Stethoscope className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold leading-tight">
                Clara · Health Assistant
              </p>
              <p className="flex items-center gap-1.5 text-xs text-primary-foreground/80">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Online now
              </p>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close chat"
            className="rounded-md p-1.5 hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="chat-scroll flex-1 space-y-4 overflow-y-auto bg-secondary/30 p-4"
        >
          {messages.map((m) => (
            <div
              key={m.id}
              className={cn(
                "flex",
                m.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              <div
                className={cn(
                  "max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm",
                  m.role === "user"
                    ? "rounded-br-sm bg-primary text-primary-foreground"
                    : "rounded-bl-sm border border-border bg-background text-foreground"
                )}
              >
                {m.content}
              </div>
            </div>
          ))}

          {isLoading && messages[messages.length - 1]?.role === "user" && (
            <div className="flex justify-start">
              <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-border bg-background px-4 py-3 shadow-sm">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-2 w-2 animate-pulse-dot rounded-full bg-muted-foreground/60"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-xs text-destructive">
              Clara is unavailable right now. Make sure an{" "}
              <code className="font-mono">ANTHROPIC_API_KEY</code> is configured,
              then try again.
            </div>
          )}

          {messages.length <= 1 && !isLoading && (
            <div className="space-y-2 pt-1">
              <p className="px-1 text-xs font-medium text-muted-foreground">
                Try asking:
              </p>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => append({ role: "user", content: s })}
                  className="block w-full rounded-xl border border-border bg-background px-3 py-2 text-left text-sm text-foreground shadow-sm transition-colors hover:border-accent hover:bg-accent/5"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Disclaimer */}
        <p className="border-t border-border bg-background px-4 pt-2 text-[11px] leading-snug text-muted-foreground">
          Clara provides general information only, not medical advice. For
          diagnosis or treatment, see a ClearHealth doctor. In an emergency, call
          911.
        </p>

        {/* Composer */}
        <form
          onSubmit={handleSubmit}
          className="flex items-end gap-2 border-t border-border bg-background p-3"
        >
          <input
            value={input}
            onChange={handleInputChange}
            placeholder="Describe a symptom or ask a question…"
            className="flex-1 rounded-full border border-input bg-background px-4 py-2.5 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <Button
            type="submit"
            size="icon"
            className="h-10 w-10 shrink-0 rounded-full"
            disabled={isLoading || !input.trim()}
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </form>
      </div>
    </>
  );
}

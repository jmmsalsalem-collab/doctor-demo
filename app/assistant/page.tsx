"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Send,
  Lock,
  CheckCircle2,
  ArrowRight,
  TrendingDown,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useClinicConfig } from "@/lib/clinic-config";
import { cn } from "@/lib/utils";

function UserBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground shadow-sm">
        {children}
      </div>
    </div>
  );
}

function AiBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
        <Sparkles className="h-4 w-4" />
      </span>
      <div className="max-w-[85%] space-y-2 rounded-2xl rounded-tl-sm border border-border bg-background px-4 py-3 text-sm leading-relaxed text-foreground shadow-sm">
        {children}
      </div>
    </div>
  );
}

const SUGGESTIONS = [
  "Which patients are overdue for a visit?",
  "Show me denied insurance claims",
  "What's driving revenue this quarter?",
];

export default function AssistantPage() {
  const config = useClinicConfig();
  const active = config.aiEnabled && config.aiApiKey.trim().length > 0;
  const [draft, setDraft] = useState("");

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Sparkles className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-foreground">
              ClearHealth AI Agent
            </h1>
            <p className="text-sm text-muted-foreground">
              Ask questions about your practice data in plain English.
            </p>
          </div>
        </div>
        {active ? (
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
            <CheckCircle2 className="h-4 w-4" />
            Active
          </span>
        ) : (
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">
            <Lock className="h-3.5 w-3.5" />
            Add API Key to Activate
          </span>
        )}
      </div>

      {/* Chat transcript */}
      <Card>
        <CardContent className="space-y-5 p-5">
          <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Example conversation
          </p>

          <UserBubble>
            Which patients haven&apos;t been seen in over 6 months?
          </UserBubble>
          <AiBubble>
            <p>
              I found <strong>3 patients</strong> with no visit since before
              December 27, 2025:
            </p>
            <div className="divide-y divide-border overflow-hidden rounded-lg border border-border">
              {[
                { n: "Thomas Nguyen", id: "PT-1054", last: "Oct 21, 2025", note: "Type 2 diabetes — overdue for A1C" },
                { n: "William Foster", id: "PT-1050", last: "Nov 4, 2025", note: "Hypertension — marked inactive" },
                { n: "Robert Chen", id: "PT-1046", last: "Dec 15, 2025", note: "GERD follow-up recommended" },
              ].map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between bg-secondary/30 px-3 py-2"
                >
                  <div>
                    <span className="font-medium text-foreground">{p.n}</span>
                    <span className="ml-2 font-mono text-xs text-muted-foreground">
                      {p.id}
                    </span>
                    <p className="text-xs text-muted-foreground">{p.note}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{p.last}</span>
                </div>
              ))}
            </div>
            <p className="text-muted-foreground">
              Want me to draft recall messages for these patients?
            </p>
          </AiBubble>

          <UserBubble>What&apos;s our no-show rate this month?</UserBubble>
          <AiBubble>
            <p>
              Your no-show rate for June is{" "}
              <strong className="text-foreground">6.8%</strong> — 14 missed
              appointments out of 206 booked.
            </p>
            <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-emerald-700">
              <TrendingDown className="h-4 w-4" />
              <span className="text-xs font-medium">
                Down from 8.1% in May (−1.3 pts)
              </span>
            </div>
            <p className="text-muted-foreground">
              Urgent visits have the highest no-show rate (11%). Automated SMS
              reminders 24h prior could help reduce this further.
            </p>
          </AiBubble>

          <UserBubble>
            Summarize Dr. Reyes&apos;s schedule for tomorrow.
          </UserBubble>
          <AiBubble>
            <p>
              <strong>Dr. Daniel Reyes</strong> has 5 appointments tomorrow
              (Sun, Jun 28) — 3h 20m of booked time:
            </p>
            <div className="space-y-1.5">
              {[
                { t: "9:00 AM", p: "Olivia Park", type: "Annual · Room 2" },
                { t: "10:00 AM", p: "Grace Kim", type: "Follow-up · Room 2" },
                { t: "11:15 AM", p: "Carlos Mendoza", type: "New Patient · Room 2" },
                { t: "1:30 PM", p: "Aisha Rahman", type: "Follow-up · Room 2" },
                { t: "2:45 PM", p: "New patient intake", type: "New Patient · Room 2" },
              ].map((s) => (
                <div
                  key={s.t}
                  className="flex items-center gap-3 rounded-md bg-secondary/30 px-3 py-1.5"
                >
                  <span className="w-16 shrink-0 text-xs font-semibold text-foreground">
                    {s.t}
                  </span>
                  <span className="text-sm text-foreground">{s.p}</span>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {s.type}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-muted-foreground">
              There&apos;s a 1h 15m gap between 12:00 and 1:30 PM if you need to
              fit in an urgent visit.
            </p>
          </AiBubble>
        </CardContent>
      </Card>

      {/* Composer */}
      <div className="space-y-3">
        <div className="flex items-end gap-2 rounded-xl border border-border bg-background p-2 shadow-sm">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            disabled={!active}
            placeholder={
              active
                ? "Ask about your practice data…"
                : "Ask about your practice data… (locked)"
            }
            className="flex-1 bg-transparent px-3 py-2 text-sm focus-visible:outline-none disabled:cursor-not-allowed"
          />
          <Button size="icon" disabled={!active || !draft.trim()} className="shrink-0">
            <Send className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <span
              key={s}
              className={cn(
                "rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground",
                active && "cursor-pointer hover:border-accent hover:text-accent"
              )}
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Banner */}
      {active ? (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <p>
            Connected and live · running on{" "}
            <strong>Claude {config.aiModel}</strong>. Responses query your
            practice data in real time.
          </p>
        </div>
      ) : (
        <Link
          href="/settings"
          className="flex items-center justify-between gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm transition-colors hover:bg-primary/10"
        >
          <div className="flex items-center gap-3">
            <Lock className="h-5 w-5 shrink-0 text-primary" />
            <p className="text-foreground">
              <strong>Connect your API key in Settings</strong> to activate live
              responses.
            </p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-primary" />
        </Link>
      )}
    </div>
  );
}

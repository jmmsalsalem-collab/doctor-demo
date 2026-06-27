"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Send,
  Lock,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  TrendingDown,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useClinicConfig } from "@/lib/clinic-config";
import { useLanguage, type Localized } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function UserBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[80%] rounded-2xl rounded-ee-sm bg-[#0A1628] px-4 py-2.5 text-sm text-white shadow-sm">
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
      <div className="max-w-[85%] space-y-2 rounded-2xl rounded-ss-sm border border-border bg-white px-4 py-3 text-sm leading-relaxed text-foreground shadow-sm">
        {children}
      </div>
    </div>
  );
}

const OVERDUE = [
  { name: { en: "Nasser Al-Sabah", ar: "ناصر الصباح" }, id: "PT-1054", last: { en: "Oct 21, 2025", ar: "٢١ أكتوبر ٢٠٢٥" }, noteKey: "a1note1" as const },
  { name: { en: "Ahmad Al-Rashidi", ar: "أحمد الرشيدي" }, id: "PT-1050", last: { en: "Nov 4, 2025", ar: "٤ نوفمبر ٢٠٢٥" }, noteKey: "a1note2" as const },
  { name: { en: "Khaled Al-Dosari", ar: "خالد الدوسري" }, id: "PT-1046", last: { en: "Dec 15, 2025", ar: "١٥ ديسمبر ٢٠٢٥" }, noteKey: "a1note3" as const },
];

const SCHEDULE: { time: Localized; patient: Localized; meta: Localized }[] = [
  { time: { en: "9:00 AM", ar: "٩:٠٠ ص" }, patient: { en: "Reem Al-Khalifa", ar: "ريم الخليفة" }, meta: { en: "Annual · Room 2", ar: "فحص سنوي · غرفة ٢" } },
  { time: { en: "10:00 AM", ar: "١٠:٠٠ ص" }, patient: { en: "Dana Al-Saleh", ar: "دانة الصالح" }, meta: { en: "Follow-up · Room 2", ar: "مراجعة · غرفة ٢" } },
  { time: { en: "11:15 AM", ar: "١١:١٥ ص" }, patient: { en: "Saud Al-Enezi", ar: "سعود العنزي" }, meta: { en: "New Patient · Room 2", ar: "مريض جديد · غرفة ٢" } },
  { time: { en: "1:30 PM", ar: "١:٣٠ م" }, patient: { en: "Nora Al-Ajmi", ar: "نورة العجمي" }, meta: { en: "Follow-up · Room 2", ar: "مراجعة · غرفة ٢" } },
  { time: { en: "2:45 PM", ar: "٢:٤٥ م" }, patient: { en: "New intake", ar: "تسجيل جديد" }, meta: { en: "New Patient · Room 2", ar: "مريض جديد · غرفة ٢" } },
];

export default function AssistantPage() {
  const config = useClinicConfig();
  const { t, loc, lang } = useLanguage();
  const active = config.aiEnabled && config.aiApiKey.trim().length > 0;
  const [draft, setDraft] = useState("");

  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A1628] text-white">
            <Sparkles className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-foreground">
              {t("assistant", "title")}
            </h1>
            <p className="text-sm text-muted-foreground">
              {t("assistant", "subtitle")}
            </p>
          </div>
        </div>
        {active ? (
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
            <CheckCircle2 className="h-4 w-4" />
            {t("assistant", "active")}
          </span>
        ) : (
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">
            <Lock className="h-3.5 w-3.5" />
            {t("assistant", "addKey")}
          </span>
        )}
      </div>

      {/* Transcript */}
      <Card>
        <CardContent className="space-y-5 p-5">
          <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {t("assistant", "example")}
          </p>

          <UserBubble>{t("assistant", "q1")}</UserBubble>
          <AiBubble>
            <p>{t("assistant", "a1intro")}</p>
            <div className="divide-y divide-border overflow-hidden rounded-lg border border-border">
              {OVERDUE.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between bg-secondary/40 px-3 py-2"
                >
                  <div>
                    <span className="font-medium text-foreground">{loc(p.name)}</span>
                    <span className="ms-2 font-mono text-xs text-muted-foreground">
                      {p.id}
                    </span>
                    <p className="text-xs text-muted-foreground">
                      {t("assistant", p.noteKey)}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">{loc(p.last)}</span>
                </div>
              ))}
            </div>
            <p className="text-muted-foreground">{t("assistant", "a1follow")}</p>
          </AiBubble>

          <UserBubble>{t("assistant", "q2")}</UserBubble>
          <AiBubble>
            <p>{t("assistant", "a2intro")}</p>
            <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-emerald-700">
              <TrendingDown className="h-4 w-4" />
              <span className="text-xs font-medium">{t("assistant", "a2down")}</span>
            </div>
            <p className="text-muted-foreground">{t("assistant", "a2tip")}</p>
          </AiBubble>

          <UserBubble>{t("assistant", "q3")}</UserBubble>
          <AiBubble>
            <p>{t("assistant", "a3intro")}</p>
            <div className="space-y-1.5">
              {SCHEDULE.map((s, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-md bg-secondary/40 px-3 py-1.5"
                >
                  <span className="tabular w-16 shrink-0 text-xs font-semibold text-foreground">
                    {loc(s.time)}
                  </span>
                  <span className="text-sm text-foreground">{loc(s.patient)}</span>
                  <span className="ms-auto text-xs text-muted-foreground">
                    {loc(s.meta)}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-muted-foreground">{t("assistant", "a3gap")}</p>
          </AiBubble>
        </CardContent>
      </Card>

      {/* Composer */}
      <div className="space-y-3">
        <div className="flex items-end gap-2 rounded-xl border border-border bg-white p-2 shadow-sm">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            disabled={!active}
            placeholder={
              active ? t("assistant", "composer") : t("assistant", "composerLocked")
            }
            className="flex-1 bg-transparent px-3 py-2 text-sm focus-visible:outline-none disabled:cursor-not-allowed"
          />
          <Button size="icon" disabled={!active || !draft.trim()} className="shrink-0">
            <Send className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["s1", "s2", "s3"] as const).map((s) => (
            <span
              key={s}
              className={cn(
                "rounded-full border border-border bg-white px-3 py-1.5 text-xs text-muted-foreground",
                active && "cursor-pointer hover:border-accent hover:text-accent"
              )}
            >
              {t("assistant", s)}
            </span>
          ))}
        </div>
      </div>

      {/* Banner */}
      {active ? (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <p>
            {t("assistant", "bannerActiveA")}{" "}
            <strong>Claude {config.aiModel}</strong>
            {t("assistant", "bannerActiveB")}
          </p>
        </div>
      ) : (
        <Link
          href="/settings"
          className="flex items-center justify-between gap-3 rounded-xl border border-[#0A1628]/15 bg-[#0A1628]/[0.04] p-4 text-sm transition-colors hover:bg-[#0A1628]/[0.07]"
        >
          <div className="flex items-center gap-3">
            <Lock className="h-5 w-5 shrink-0 text-[#0A1628]" />
            <p className="text-foreground">{t("assistant", "bannerLocked")}</p>
          </div>
          <Arrow className="h-4 w-4 shrink-0 text-[#0A1628]" />
        </Link>
      )}
    </div>
  );
}

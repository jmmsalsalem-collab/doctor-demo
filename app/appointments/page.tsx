"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, CalendarDays, List, ChevronLeft, ChevronRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ApptStatusBadge, ApptTypeBadge } from "@/components/status-badge";
import { useLanguage } from "@/lib/i18n";
import { APPOINTMENTS, formatDate } from "@/lib/data";

const WEEK = [
  { key: "Sun", day: { en: "Sun", ar: "الأحد" }, date: { en: "Jun 21", ar: "٢١ يونيو" } },
  { key: "Mon", day: { en: "Mon", ar: "الإثنين" }, date: { en: "Jun 22", ar: "٢٢ يونيو" } },
  { key: "Tue", day: { en: "Tue", ar: "الثلاثاء" }, date: { en: "Jun 23", ar: "٢٣ يونيو" } },
  { key: "Wed", day: { en: "Wed", ar: "الأربعاء" }, date: { en: "Jun 24", ar: "٢٤ يونيو" } },
  { key: "Thu", day: { en: "Thu", ar: "الخميس" }, date: { en: "Jun 25", ar: "٢٥ يونيو" } },
  { key: "Fri", day: { en: "Fri", ar: "الجمعة" }, date: { en: "Jun 26", ar: "٢٦ يونيو" } },
  { key: "Sat", day: { en: "Sat", ar: "السبت" }, date: { en: "Jun 27", ar: "٢٧ يونيو" } },
];

const WEEKDAY_HEADERS = [
  { en: "Sun", ar: "أحد" },
  { en: "Mon", ar: "إثنين" },
  { en: "Tue", ar: "ثلاثاء" },
  { en: "Wed", ar: "أربعاء" },
  { en: "Thu", ar: "خميس" },
  { en: "Fri", ar: "جمعة" },
  { en: "Sat", ar: "سبت" },
];

// June 2026 starts on Monday; Sunday-start grid → 1 leading blank.
const MONTH_CELLS = [null, ...Array.from({ length: 30 }, (_, i) => i + 1)];

type View = "calendar" | "list";
type Range = "day" | "week" | "month";

export default function AppointmentsPage() {
  const { t, loc, lang } = useLanguage();
  const [view, setView] = useState<View>("calendar");
  const [range, setRange] = useState<Range>("week");

  const byDay = (key: string) =>
    APPOINTMENTS.filter((a) => a.day === key).sort((x, y) =>
      x.time.localeCompare(y.time)
    );

  const sorted = [...APPOINTMENTS].sort((a, b) =>
    a.date === b.date ? a.time.localeCompare(b.time) : a.date < b.date ? -1 : 1
  );

  const PrevIcon = lang === "ar" ? ChevronRight : ChevronLeft;
  const NextIcon = lang === "ar" ? ChevronLeft : ChevronRight;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {t("appointments", "title")}
          </h1>
          <p className="text-sm text-muted-foreground">
            {t("appointments", "weekOf")} · {APPOINTMENTS.length}{" "}
            {t("appointments", "scheduled")}
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4" />
          {t("appointments", "newAppt")}
        </Button>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-border bg-white p-1">
          <ToggleBtn active={view === "calendar"} onClick={() => setView("calendar")}>
            <CalendarDays className="h-4 w-4" /> {t("appointments", "calendar")}
          </ToggleBtn>
          <ToggleBtn active={view === "list"} onClick={() => setView("list")}>
            <List className="h-4 w-4" /> {t("appointments", "list")}
          </ToggleBtn>
        </div>

        {view === "calendar" && (
          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-lg border border-border bg-white p-1">
              {(["day", "week", "month"] as Range[]).map((r) => (
                <ToggleBtn key={r} active={range === r} onClick={() => setRange(r)}>
                  {t("appointments", r)}
                </ToggleBtn>
              ))}
            </div>
            <div className="hidden items-center gap-1 sm:flex">
              <Button variant="outline" size="icon" className="h-9 w-9">
                <PrevIcon className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="h-9 w-9">
                <NextIcon className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Calendar — Week */}
      {view === "calendar" && range === "week" && (
        <div className="grid gap-3 md:grid-cols-4 xl:grid-cols-7">
          {WEEK.map((d) => {
            const appts = byDay(d.key);
            const isToday = d.key === "Sat";
            return (
              <Card key={d.key} className={isToday ? "ring-1 ring-accent/40" : ""}>
                <div className="border-b border-border px-3 py-2">
                  <p className="text-sm font-semibold text-foreground">
                    {loc(d.day)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {loc(d.date)}
                    {isToday && (
                      <span className="ms-1.5 font-medium text-accent">
                        {t("appointments", "today")}
                      </span>
                    )}
                  </p>
                </div>
                <CardContent className="space-y-2 p-2">
                  {appts.length === 0 && (
                    <p className="px-1 py-4 text-center text-xs text-muted-foreground">
                      {t("appointments", "noAppts")}
                    </p>
                  )}
                  {appts.map((a) => (
                    <Link
                      key={a.id}
                      href={`/patients/${a.patientId}`}
                      className="block rounded-lg border border-border p-2.5 transition-colors hover:border-accent/50 hover:bg-accent/[0.03]"
                    >
                      <p className="tabular text-xs font-semibold text-foreground">
                        {a.time}
                      </p>
                      <p className="truncate text-sm font-medium text-foreground">
                        {loc(a.patient)}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {loc(a.provider)} · {loc(a.room)}
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        <ApptTypeBadge type={a.type} />
                        <ApptStatusBadge status={a.status} />
                      </div>
                    </Link>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Calendar — Day */}
      {view === "calendar" && range === "day" && (
        <Card>
          <div className="border-b border-border px-5 py-3">
            <p className="font-semibold text-foreground">
              {loc({ en: "Saturday, June 27", ar: "السبت، ٢٧ يونيو" })}
            </p>
            <p className="text-xs text-muted-foreground">
              {byDay("Sat").length} {t("appointments", "apptsToday")}
            </p>
          </div>
          <CardContent className="space-y-1 p-3">
            {byDay("Sat").map((a) => (
              <Link
                key={a.id}
                href={`/patients/${a.patientId}`}
                className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-secondary"
              >
                <span className="tabular w-20 shrink-0 text-sm font-semibold text-foreground">
                  {a.time}
                </span>
                <span className="h-10 w-1 shrink-0 rounded-full bg-accent" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-foreground">{loc(a.patient)}</p>
                  <p className="text-xs text-muted-foreground">
                    {loc(a.provider)} · {loc(a.room)} · {a.durationMin}{" "}
                    {t("common", "min")}
                  </p>
                </div>
                <div className="hidden gap-2 sm:flex">
                  <ApptTypeBadge type={a.type} />
                  <ApptStatusBadge status={a.status} />
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Calendar — Month */}
      {view === "calendar" && range === "month" && (
        <Card>
          <div className="border-b border-border px-5 py-3">
            <p className="font-semibold text-foreground">
              {loc({ en: "June 2026", ar: "يونيو ٢٠٢٦" })}
            </p>
          </div>
          <CardContent className="p-4">
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold uppercase text-muted-foreground">
              {WEEKDAY_HEADERS.map((d, i) => (
                <div key={i} className="py-2">
                  {loc(d)}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {MONTH_CELLS.map((day, idx) => {
                if (day === null)
                  return <div key={`b${idx}`} className="min-h-[64px]" />;
                const iso = `2026-06-${String(day).padStart(2, "0")}`;
                const count = APPOINTMENTS.filter((a) => a.date === iso).length;
                const isToday = day === 27;
                return (
                  <div
                    key={day}
                    className={`min-h-[64px] rounded-lg border p-1.5 text-sm ${
                      isToday
                        ? "border-accent bg-accent/[0.04]"
                        : "border-border bg-white"
                    }`}
                  >
                    <span
                      className={`tabular font-medium ${
                        isToday ? "text-accent" : "text-foreground"
                      }`}
                    >
                      {day}
                    </span>
                    {count > 0 && (
                      <div className="mt-1">
                        <span className="inline-flex items-center rounded bg-accent/10 px-1.5 py-0.5 text-[10px] font-medium text-accent">
                          {count}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* List view */}
      {view === "list" && (
        <Card>
          <CardContent className="p-0">
            <Table className="zebra">
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>{t("appointments", "date")}</TableHead>
                  <TableHead>{t("appointments", "time")}</TableHead>
                  <TableHead>{t("appointments", "patient")}</TableHead>
                  <TableHead className="hidden md:table-cell">
                    {t("appointments", "doctor")}
                  </TableHead>
                  <TableHead>{t("appointments", "type")}</TableHead>
                  <TableHead className="hidden lg:table-cell">
                    {t("appointments", "room")}
                  </TableHead>
                  <TableHead>{t("common", "status")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sorted.map((a) => (
                  <TableRow key={a.id}>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatDate(a.date, lang)}
                    </TableCell>
                    <TableCell className="tabular text-sm font-medium">
                      {a.time}
                    </TableCell>
                    <TableCell>
                      <Link
                        href={`/patients/${a.patientId}`}
                        className="font-medium text-foreground hover:text-accent"
                      >
                        {loc(a.patient)}
                      </Link>
                    </TableCell>
                    <TableCell className="hidden text-sm text-muted-foreground md:table-cell">
                      {loc(a.provider)}
                    </TableCell>
                    <TableCell>
                      <ApptTypeBadge type={a.type} />
                    </TableCell>
                    <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">
                      {loc(a.room)}
                    </TableCell>
                    <TableCell>
                      <ApptStatusBadge status={a.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function ToggleBtn({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
        active
          ? "bg-[#0A1628] text-white"
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}

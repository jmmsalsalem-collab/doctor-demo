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
import { APPOINTMENTS, formatDate } from "@/lib/data";

const WEEK = [
  { key: "Mon", date: "Jun 22" },
  { key: "Tue", date: "Jun 23" },
  { key: "Wed", date: "Jun 24" },
  { key: "Thu", date: "Jun 25" },
  { key: "Fri", date: "Jun 26" },
  { key: "Sat", date: "Jun 27" },
];

// June 2026 starts on a Monday; 30 days.
const MONTH_DAYS = Array.from({ length: 30 }, (_, i) => i + 1);
const APPT_DAYS = new Set([22, 23, 24, 25, 26, 27]);

type View = "calendar" | "list";
type Range = "day" | "week" | "month";

export default function AppointmentsPage() {
  const [view, setView] = useState<View>("calendar");
  const [range, setRange] = useState<Range>("week");

  const byDay = (key: string) =>
    APPOINTMENTS.filter((a) => a.day === key).sort((x, y) =>
      x.time.localeCompare(y.time)
    );

  const sorted = [...APPOINTMENTS].sort((a, b) =>
    a.date === b.date ? a.time.localeCompare(b.time) : a.date < b.date ? -1 : 1
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Appointments
          </h1>
          <p className="text-sm text-muted-foreground">
            Week of June 22–28, 2026 · {APPOINTMENTS.length} scheduled
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4" />
          New Appointment
        </Button>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-border bg-background p-1">
          <ToggleBtn active={view === "calendar"} onClick={() => setView("calendar")}>
            <CalendarDays className="h-4 w-4" /> Calendar
          </ToggleBtn>
          <ToggleBtn active={view === "list"} onClick={() => setView("list")}>
            <List className="h-4 w-4" /> List
          </ToggleBtn>
        </div>

        {view === "calendar" && (
          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-lg border border-border bg-background p-1">
              {(["day", "week", "month"] as Range[]).map((r) => (
                <ToggleBtn key={r} active={range === r} onClick={() => setRange(r)}>
                  <span className="capitalize">{r}</span>
                </ToggleBtn>
              ))}
            </div>
            <div className="hidden items-center gap-1 sm:flex">
              <Button variant="outline" size="icon" className="h-9 w-9">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="h-9 w-9">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Calendar — Week */}
      {view === "calendar" && range === "week" && (
        <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
          {WEEK.map((d) => {
            const appts = byDay(d.key);
            const isToday = d.key === "Sat";
            return (
              <Card key={d.key} className={isToday ? "ring-2 ring-accent/40" : ""}>
                <div className="border-b border-border px-3 py-2">
                  <p className="text-sm font-semibold text-foreground">{d.key}</p>
                  <p className="text-xs text-muted-foreground">
                    {d.date}
                    {isToday && (
                      <span className="ml-1.5 font-medium text-accent">Today</span>
                    )}
                  </p>
                </div>
                <CardContent className="space-y-2 p-2">
                  {appts.length === 0 && (
                    <p className="px-1 py-4 text-center text-xs text-muted-foreground">
                      No appointments
                    </p>
                  )}
                  {appts.map((a) => (
                    <Link
                      key={a.id}
                      href={`/patients/${a.patientId}`}
                      className="block rounded-lg border border-border bg-background p-2.5 transition-colors hover:border-accent/50 hover:bg-accent/5"
                    >
                      <p className="text-xs font-semibold text-foreground">
                        {a.time}
                      </p>
                      <p className="truncate text-sm font-medium text-foreground">
                        {a.patient}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {a.provider} · {a.room}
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
            <p className="font-semibold text-foreground">Saturday, June 27</p>
            <p className="text-xs text-muted-foreground">
              {byDay("Sat").length} appointments today
            </p>
          </div>
          <CardContent className="space-y-1 p-3">
            {byDay("Sat").map((a) => (
              <Link
                key={a.id}
                href={`/patients/${a.patientId}`}
                className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-secondary/60"
              >
                <span className="w-20 shrink-0 text-sm font-semibold text-foreground">
                  {a.time}
                </span>
                <span className="h-10 w-1 shrink-0 rounded-full bg-accent" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-foreground">{a.patient}</p>
                  <p className="text-xs text-muted-foreground">
                    {a.provider} · {a.room} · {a.durationMin} min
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
            <p className="font-semibold text-foreground">June 2026</p>
          </div>
          <CardContent className="p-4">
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold uppercase text-muted-foreground">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                <div key={d} className="py-2">
                  {d}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {MONTH_DAYS.map((day) => {
                const has = APPT_DAYS.has(day);
                const isToday = day === 27;
                const count = APPOINTMENTS.filter(
                  (a) => a.date === `2026-06-${String(day).padStart(2, "0")}`
                ).length;
                return (
                  <div
                    key={day}
                    className={`min-h-[64px] rounded-lg border p-1.5 text-sm ${
                      isToday
                        ? "border-accent bg-accent/5"
                        : "border-border bg-background"
                    }`}
                  >
                    <span
                      className={`font-medium ${
                        isToday ? "text-accent" : "text-foreground"
                      }`}
                    >
                      {day}
                    </span>
                    {has && count > 0 && (
                      <div className="mt-1">
                        <span className="inline-flex items-center rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                          {count} appt{count > 1 ? "s" : ""}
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
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead className="hidden md:table-cell">Doctor</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="hidden lg:table-cell">Room</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sorted.map((a) => (
                  <TableRow key={a.id}>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatDate(a.date)}
                    </TableCell>
                    <TableCell className="text-sm font-medium">{a.time}</TableCell>
                    <TableCell>
                      <Link
                        href={`/patients/${a.patientId}`}
                        className="font-medium text-foreground hover:text-primary"
                      >
                        {a.patient}
                      </Link>
                    </TableCell>
                    <TableCell className="hidden text-sm text-muted-foreground md:table-cell">
                      {a.provider}
                    </TableCell>
                    <TableCell>
                      <ApptTypeBadge type={a.type} />
                    </TableCell>
                    <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">
                      {a.room}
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
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}

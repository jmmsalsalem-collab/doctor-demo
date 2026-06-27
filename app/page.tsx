"use client";

import Link from "next/link";
import {
  Users,
  CalendarDays,
  Receipt,
  UserPlus,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ApptsBarChart, RevenueAreaChart } from "@/components/charts";
import { AskAiButton } from "@/components/ask-ai-button";
import { ApptStatusBadge, ApptTypeBadge } from "@/components/status-badge";
import { useLanguage } from "@/lib/i18n";
import {
  KPIS,
  APPTS_BY_DAY,
  REVENUE_BY_MONTH,
  APPOINTMENTS,
  formatKWDk,
} from "@/lib/data";

export default function DashboardPage() {
  const { t, loc, lang } = useLanguage();
  const todays = APPOINTMENTS.filter((a) => a.day === "Sat");

  const kpis = [
    {
      label: t("dashboard", "seenToday"),
      value: String(KPIS.patientsSeenToday),
      icon: Users,
      delta: `+2 ${t("dashboard", "vsYesterday")}`,
      up: true,
      accent: "#0D9488",
    },
    {
      label: t("dashboard", "apptsWeek"),
      value: String(KPIS.appointmentsThisWeek),
      icon: CalendarDays,
      delta: `+12% ${t("dashboard", "vsLastWeek")}`,
      up: true,
      accent: "#0A1628",
    },
    {
      label: t("dashboard", "outstanding"),
      value: formatKWDk(KPIS.outstandingInvoices, lang),
      icon: Receipt,
      delta: `5 ${t("dashboard", "unpaidClaims")}`,
      up: false,
      accent: "#D97706",
    },
    {
      label: t("dashboard", "newPatients"),
      value: String(KPIS.newPatientsThisMonth),
      icon: UserPlus,
      delta: `+3 ${t("dashboard", "vsMay")}`,
      up: true,
      accent: "#0D9488",
    },
    {
      label: t("dashboard", "revenue"),
      value: formatKWDk(KPIS.revenueThisMonth, lang),
      icon: TrendingUp,
      delta: `+4.1% ${t("dashboard", "momGrowth")}`,
      up: true,
      accent: "#0A1628",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {t("dashboard", "title")}
          </h1>
          <p className="text-sm text-muted-foreground">
            {t("dashboard", "overview")} · {loc({ en: "Saturday, June 27, 2026", ar: "السبت، ٢٧ يونيو ٢٠٢٦" })}
          </p>
        </div>
        <Button asChild>
          <Link href="/appointments">
            <CalendarDays className="h-4 w-4" />
            {t("dashboard", "newAppt")}
          </Link>
        </Button>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-border border-s-[3px] bg-white p-5 shadow-sm"
            style={{ borderInlineStartColor: kpi.accent }}
          >
            <div className="flex items-center justify-between">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-lg"
                style={{ backgroundColor: `${kpi.accent}14`, color: kpi.accent }}
              >
                <kpi.icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
            </div>
            <p className="tabular mt-4 text-2xl font-bold text-foreground">
              {kpi.value}
            </p>
            <p className="text-xs font-medium text-muted-foreground">
              {kpi.label}
            </p>
            <p
              className={`mt-2 flex items-center gap-1 text-xs font-medium ${
                kpi.up ? "text-emerald-600" : "text-amber-600"
              }`}
            >
              {kpi.up ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : (
                <ArrowDownRight className="h-3.5 w-3.5" />
              )}
              {kpi.delta}
            </p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">
              {t("dashboard", "apptsByDay")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ApptsBarChart
              rtl={lang === "ar"}
              data={APPTS_BY_DAY.map((d) => ({
                label: loc(d.day),
                value: d.count,
              }))}
            />
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-base">
              {t("dashboard", "revenue12")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RevenueAreaChart
              rtl={lang === "ar"}
              formatter={(v) => formatKWDk(v, lang)}
              data={REVENUE_BY_MONTH.map((d) => ({
                label: loc(d.month),
                value: d.value,
              }))}
            />
          </CardContent>
        </Card>
      </div>

      {/* Today's schedule */}
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle className="text-base">
            {t("dashboard", "todaysSchedule")}
          </CardTitle>
          <Button asChild variant="ghost" size="sm">
            <Link href="/appointments">{t("common", "viewAll")}</Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-2">
          {todays.map((a) => (
            <div
              key={a.id}
              className="flex flex-col gap-2 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <span className="tabular w-20 shrink-0 text-sm font-semibold text-foreground">
                  {a.time}
                </span>
                <div>
                  <Link
                    href={`/patients/${a.patientId}`}
                    className="text-sm font-medium text-foreground hover:text-accent"
                  >
                    {loc(a.patient)}
                  </Link>
                  <p className="text-xs text-muted-foreground">
                    {loc(a.provider)} · {loc(a.room)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 ps-24 sm:ps-0">
                <ApptTypeBadge type={a.type} />
                <ApptStatusBadge status={a.status} />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <AskAiButton />
    </div>
  );
}

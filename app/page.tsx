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
  Clock,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, RevenueChart } from "@/components/charts";
import { AskAiButton } from "@/components/ask-ai-button";
import { ApptStatusBadge, ApptTypeBadge } from "@/components/status-badge";
import {
  KPIS,
  APPTS_BY_DAY,
  REVENUE_BY_MONTH,
  APPOINTMENTS,
  TODAY_LABEL,
  formatCurrency,
} from "@/lib/data";

const KPI_CARDS = [
  {
    label: "Patients Seen Today",
    value: KPIS.patientsSeenToday.toString(),
    icon: Users,
    delta: "+2 vs. yesterday",
    up: true,
  },
  {
    label: "Appointments This Week",
    value: KPIS.appointmentsThisWeek.toString(),
    icon: CalendarDays,
    delta: "+12% vs. last week",
    up: true,
  },
  {
    label: "Outstanding Invoices",
    value: formatCurrency(KPIS.outstandingInvoices),
    icon: Receipt,
    delta: "5 unpaid claims",
    up: false,
  },
  {
    label: "New Patients (Jun)",
    value: KPIS.newPatientsThisMonth.toString(),
    icon: UserPlus,
    delta: "+3 vs. May",
    up: true,
  },
  {
    label: "Revenue (Jun)",
    value: formatCurrency(KPIS.revenueThisMonth),
    icon: TrendingUp,
    delta: "+4.1% MoM",
    up: true,
  },
];

export default function DashboardPage() {
  const todays = APPOINTMENTS.filter((a) => a.day === "Sat");

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Practice overview · {TODAY_LABEL}
          </p>
        </div>
        <Button asChild>
          <Link href="/appointments">
            <CalendarDays className="h-4 w-4" />
            New Appointment
          </Link>
        </Button>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {KPI_CARDS.map((kpi) => (
          <Card key={kpi.label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <kpi.icon className="h-5 w-5" />
                </span>
              </div>
              <p className="mt-4 text-2xl font-bold text-foreground">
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
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Appointments by Day</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChart
              data={APPTS_BY_DAY.map((d) => ({ label: d.day, value: d.count }))}
            />
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-base">Revenue — Last 12 Months</CardTitle>
          </CardHeader>
          <CardContent>
            <RevenueChart data={REVENUE_BY_MONTH} />
          </CardContent>
        </Card>
      </div>

      {/* Today's schedule */}
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Clock className="h-4 w-4 text-accent" />
            Today&apos;s Schedule
          </CardTitle>
          <Button asChild variant="ghost" size="sm">
            <Link href="/appointments">View all</Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-2">
          {todays.map((a) => (
            <div
              key={a.id}
              className="flex flex-col gap-2 rounded-lg border border-border bg-background p-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <span className="w-20 shrink-0 text-sm font-semibold text-foreground">
                  {a.time}
                </span>
                <div>
                  <Link
                    href={`/patients/${a.patientId}`}
                    className="text-sm font-medium text-foreground hover:text-primary"
                  >
                    {a.patient}
                  </Link>
                  <p className="text-xs text-muted-foreground">
                    {a.provider} · {a.room}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 pl-24 sm:pl-0">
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

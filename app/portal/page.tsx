"use client";

import Link from "next/link";
import {
  CalendarClock,
  Video,
  MapPin,
  FlaskConical,
  Activity,
  HeartPulse,
  Droplet,
  Scale,
  Pill,
  FileText,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useClinicConfig } from "@/lib/clinic-config";

const APPOINTMENTS = [
  {
    title: "Annual Physical",
    doctor: "Dr. Amara Okafor",
    date: "Wed, Jul 8, 2026",
    time: "9:30 AM",
    type: "In-person",
    icon: MapPin,
  },
  {
    title: "Telehealth Follow-up",
    doctor: "Dr. Priya Nair",
    date: "Tue, Jul 21, 2026",
    time: "2:30 PM",
    type: "Video visit",
    icon: Video,
  },
];

const LABS = [
  {
    name: "Complete Blood Count (CBC)",
    result: "Normal",
    date: "Jun 12, 2026",
    status: "success" as const,
  },
  {
    name: "Lipid Panel — LDL Cholesterol",
    result: "118 mg/dL · Borderline",
    date: "Jun 12, 2026",
    status: "warning" as const,
  },
  {
    name: "Hemoglobin A1C",
    result: "5.4% · Normal",
    date: "Jun 12, 2026",
    status: "success" as const,
  },
  {
    name: "Vitamin D, 25-Hydroxy",
    result: "Results pending",
    date: "Jun 24, 2026",
    status: "default" as const,
  },
];

const VITALS = [
  { icon: HeartPulse, label: "Blood Pressure", value: "118/76", unit: "mmHg" },
  { icon: Activity, label: "Resting Heart Rate", value: "64", unit: "bpm" },
  { icon: Scale, label: "BMI", value: "23.1", unit: "kg/m²" },
  { icon: Droplet, label: "Blood Glucose", value: "92", unit: "mg/dL" },
];

const MEDICATIONS = [
  { name: "Lisinopril 10mg", detail: "Once daily · Refills: 2" },
  { name: "Atorvastatin 20mg", detail: "Once daily at bedtime · Refills: 3" },
  { name: "Vitamin D3 2000 IU", detail: "Once daily · Over the counter" },
];

function statusBadge(status: "success" | "warning" | "default") {
  if (status === "success")
    return <Badge variant="success">Normal</Badge>;
  if (status === "warning")
    return <Badge variant="warning">Review</Badge>;
  return <Badge variant="outline">Pending</Badge>;
}

export default function PortalPage() {
  const config = useClinicConfig();

  return (
    <div className="bg-secondary/30">
      <div className="container max-w-6xl py-14">
        {/* Greeting */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-accent">Patient Portal</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Welcome back, Jordan
            </h1>
            <p className="mt-2 text-muted-foreground">
              Here&apos;s your health snapshot at {config.clinicName}.
            </p>
          </div>
          <Button asChild>
            <Link href="/book">
              Book a new visit
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Vitals */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {VITALS.map((v) => (
            <Card key={v.label}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <v.icon className="h-5 w-5" />
                  </span>
                </div>
                <p className="mt-4 text-2xl font-bold text-foreground">
                  {v.value}
                  <span className="ml-1 text-sm font-normal text-muted-foreground">
                    {v.unit}
                  </span>
                </p>
                <p className="text-sm text-muted-foreground">{v.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Appointments */}
          <div className="space-y-6 lg:col-span-2">
            <Card>
              <CardHeader className="flex-row items-center justify-between space-y-0">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarClock className="h-5 w-5 text-accent" />
                    Upcoming appointments
                  </CardTitle>
                  <CardDescription>
                    Your next scheduled visits.
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {APPOINTMENTS.map((a) => (
                  <div
                    key={a.title}
                    className="flex flex-col gap-3 rounded-lg border border-border bg-background p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-accent">
                        <a.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-semibold text-foreground">
                          {a.title}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {a.doctor} · {a.type}
                        </p>
                      </div>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-sm font-medium text-foreground">
                        {a.date}
                      </p>
                      <p className="text-sm text-muted-foreground">{a.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Lab results */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FlaskConical className="h-5 w-5 text-accent" />
                  Recent lab results
                </CardTitle>
                <CardDescription>
                  Collected at your Jun 12 and Jun 24 visits.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {LABS.map((lab) => (
                  <div
                    key={lab.name}
                    className="flex items-center justify-between gap-4 rounded-lg border border-border bg-background px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {lab.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {lab.result} · {lab.date}
                      </p>
                    </div>
                    {statusBadge(lab.status)}
                  </div>
                ))}
                <p className="pt-2 text-xs text-muted-foreground">
                  Results are for demonstration only and are not real medical
                  data.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Health summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-accent" />
                  Health summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div>
                  <p className="font-medium text-foreground">Care plan</p>
                  <p className="mt-1 text-muted-foreground">
                    Stable and well-managed. Continue current medications and
                    revisit cholesterol at your annual physical in July.
                  </p>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="font-medium text-foreground">Allergies</p>
                  <p className="mt-1 text-muted-foreground">
                    Penicillin (hives)
                  </p>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="font-medium text-foreground">Conditions</p>
                  <p className="mt-1 text-muted-foreground">
                    Hypertension (controlled), Elevated LDL
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Pill className="h-5 w-5 text-accent" />
                  Current medications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {MEDICATIONS.map((m) => (
                  <div
                    key={m.name}
                    className="rounded-lg border border-border bg-background p-3"
                  >
                    <p className="text-sm font-medium text-foreground">
                      {m.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{m.detail}</p>
                  </div>
                ))}
                <Button variant="outline" className="w-full" size="sm">
                  Request a refill
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

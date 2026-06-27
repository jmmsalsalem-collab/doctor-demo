"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarCheck, CheckCircle2, Clock, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useClinicConfig } from "@/lib/clinic-config";

const TIME_SLOTS = [
  "8:00 AM",
  "9:30 AM",
  "11:00 AM",
  "1:00 PM",
  "2:30 PM",
  "4:00 PM",
  "5:15 PM",
];

const VISIT_TYPES = ["In-person", "Telehealth video visit"];

export default function BookPage() {
  const config = useClinicConfig();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    dob: "",
    insurance: "",
    reason: "",
    doctor: "",
    specialty: "",
    date: "",
    time: "",
    visitType: "In-person",
    notes: "",
  });

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (submitted) {
    return (
      <div className="container max-w-2xl py-20">
        <Card className="text-center">
          <CardContent className="p-10">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-9 w-9" />
            </span>
            <h1 className="mt-6 text-2xl font-bold text-primary">
              Appointment requested!
            </h1>
            <p className="mt-3 text-muted-foreground">
              Thanks, {form.name.split(" ")[0] || "there"}. We&apos;ve received
              your request for a{" "}
              <span className="font-medium text-foreground">
                {form.visitType.toLowerCase()}
              </span>{" "}
              {form.doctor ? `with ${form.doctor} ` : ""}
              on{" "}
              <span className="font-medium text-foreground">
                {form.date || "your selected date"}
                {form.time ? ` at ${form.time}` : ""}
              </span>
              . A care coordinator from {config.clinicName} will confirm by phone
              or email shortly.
            </p>
            <div className="mt-6 rounded-lg border border-border bg-secondary/40 p-4 text-left text-sm text-muted-foreground">
              <p className="font-medium text-foreground">Reason for visit</p>
              <p className="mt-1">{form.reason || "—"}</p>
            </div>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild>
                <Link href="/portal">Go to patient portal</Link>
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: "",
                    dob: "",
                    insurance: "",
                    reason: "",
                    doctor: "",
                    specialty: "",
                    date: "",
                    time: "",
                    visitType: "In-person",
                    notes: "",
                  });
                }}
              >
                Book another visit
              </Button>
            </div>
            <p className="mt-6 text-xs text-muted-foreground">
              This is a demo — no real appointment has been scheduled.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="bg-secondary/30">
      <div className="container max-w-5xl py-14">
        <div className="mb-10 text-center">
          <Badge variant="accent" className="mb-4 gap-1.5">
            <CalendarCheck className="h-3.5 w-3.5" />
            New appointment
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Book your visit
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Tell us a little about yourself and what you need. It takes about two
            minutes, and our team will confirm your time.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <form onSubmit={handleSubmit} className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Patient intake</CardTitle>
                <CardDescription>
                  Fields marked with * are required.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full name *</Label>
                    <Input
                      id="name"
                      required
                      placeholder="Jordan Avery"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dob">Date of birth *</Label>
                    <Input
                      id="dob"
                      type="date"
                      required
                      value={form.dob}
                      onChange={(e) => update("dob", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="insurance">Insurance provider</Label>
                  <Input
                    id="insurance"
                    placeholder="e.g. Blue Shield, Aetna, Self-pay"
                    value={form.insurance}
                    onChange={(e) => update("insurance", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for visit *</Label>
                  <Input
                    id="reason"
                    required
                    placeholder="e.g. Annual checkup, sore throat, follow-up"
                    value={form.reason}
                    onChange={(e) => update("reason", e.target.value)}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Preferred doctor</Label>
                    <Select
                      value={form.doctor}
                      onValueChange={(v) => update("doctor", v)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="No preference" />
                      </SelectTrigger>
                      <SelectContent>
                        {config.doctors.map((d) => (
                          <SelectItem key={d.name} value={d.name}>
                            {d.name} — {d.specialty}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Specialty</Label>
                    <Select
                      value={form.specialty}
                      onValueChange={(v) => update("specialty", v)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a specialty" />
                      </SelectTrigger>
                      <SelectContent>
                        {config.specialties.map((s) => (
                          <SelectItem key={s} value={s}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="date">Preferred date *</Label>
                    <Input
                      id="date"
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) => update("date", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Preferred time *</Label>
                    <Select
                      value={form.time}
                      onValueChange={(v) => update("time", v)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a time" />
                      </SelectTrigger>
                      <SelectContent>
                        {TIME_SLOTS.map((t) => (
                          <SelectItem key={t} value={t}>
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Visit type</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {VISIT_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => update("visitType", type)}
                        className={`rounded-lg border px-4 py-3 text-sm font-medium transition-colors ${
                          form.visitType === type
                            ? "border-accent bg-accent/10 text-accent"
                            : "border-input bg-background text-muted-foreground hover:border-accent/50"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Anything else we should know?</Label>
                  <Textarea
                    id="notes"
                    placeholder="Symptoms, medications, accessibility needs…"
                    value={form.notes}
                    onChange={(e) => update("notes", e.target.value)}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Request appointment
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  By submitting, you agree to be contacted about your visit. This
                  demo does not store real data.
                </p>
              </CardContent>
            </Card>
          </form>

          <aside className="space-y-6">
            <Card>
              <CardContent className="space-y-5 p-6 text-sm">
                <div className="flex gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-medium text-foreground">Clinic hours</p>
                    <p className="mt-1 text-muted-foreground">{config.hours}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-medium text-foreground">
                      Insurance & billing
                    </p>
                    <p className="mt-1 text-muted-foreground">
                      We accept most major plans and offer transparent self-pay
                      pricing. Bring your insurance card to your visit.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-accent/30 bg-accent/5">
              <CardContent className="p-6">
                <p className="text-sm font-semibold text-foreground">
                  Not sure what you need?
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Chat with Clara, our AI health assistant, using the button in
                  the corner. She can help you pick the right kind of visit.
                </p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}

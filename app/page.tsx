"use client";

import Link from "next/link";
import {
  Stethoscope,
  ShieldCheck,
  Activity,
  Brain,
  FlaskConical,
  Video,
  ArrowRight,
  CalendarCheck,
  MessageCircle,
  Sparkles,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useClinicConfig } from "@/lib/clinic-config";

const SERVICES = [
  {
    icon: Stethoscope,
    title: "General Practice",
    desc: "Everyday primary care for adults and children — from sick visits to routine checkups, all in one trusted place.",
  },
  {
    icon: ShieldCheck,
    title: "Preventive Care",
    desc: "Screenings, immunizations, and personalized wellness plans that catch issues early and keep you healthy.",
  },
  {
    icon: Activity,
    title: "Chronic Disease Management",
    desc: "Ongoing support for diabetes, hypertension, asthma, and more, with proactive monitoring between visits.",
  },
  {
    icon: Brain,
    title: "Mental Wellness",
    desc: "Compassionate care for stress, anxiety, and depression, with counseling and medication management.",
  },
  {
    icon: FlaskConical,
    title: "Lab Work",
    desc: "On-site blood draws and diagnostics with fast, clearly explained results in your patient portal.",
  },
  {
    icon: Video,
    title: "Telehealth",
    desc: "Secure video visits from home for follow-ups, prescriptions, and quick questions — care that fits your day.",
  },
];

const STEPS = [
  {
    icon: MessageCircle,
    title: "Ask Clara",
    desc: "Chat with our AI health assistant any time to understand symptoms and decide your next step.",
  },
  {
    icon: CalendarCheck,
    title: "Book in minutes",
    desc: "Pick your provider, reason, and time with a simple online intake — no phone tag required.",
  },
  {
    icon: Stethoscope,
    title: "Get seen & followed up",
    desc: "Meet your care team in person or by video, then track results and plans in your portal.",
  },
];

const STATS = [
  { value: "15k+", label: "Patients cared for" },
  { value: "24/7", label: "AI assistant access" },
  { value: "4.9★", label: "Average patient rating" },
  { value: "<24h", label: "Typical appointment wait" },
];

export default function HomePage() {
  const config = useClinicConfig();

  return (
    <>
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="bg-grid absolute inset-0 opacity-70" />
        <div className="container relative grid gap-12 py-20 md:grid-cols-2 md:items-center md:py-28">
          <div className="animate-fade-in-up">
            <Badge variant="accent" className="mb-5 gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              AI-assisted primary care
            </Badge>
            <h1 className="text-balance text-4xl font-bold leading-[1.1] tracking-tight text-primary sm:text-5xl lg:text-6xl">
              {config.tagline}
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {config.clinicName} pairs an experienced care team with a friendly
              AI assistant — so you get clear answers, faster appointments, and
              support that never sleeps.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/book">
                  Book an appointment
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/portal">View patient portal</Link>
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex -space-x-2">
                {["AO", "DR", "SL", "MH"].map((i) => (
                  <span
                    key={i}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-primary/10 text-[10px] font-semibold text-primary"
                  >
                    {i}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
                <span className="ml-1">Loved by 15,000+ patients</span>
              </div>
            </div>
          </div>

          {/* Hero card */}
          <div className="animate-fade-in-up [animation-delay:120ms]">
            <Card className="overflow-hidden border-border/80 shadow-xl">
              <div className="flex items-center gap-3 border-b border-border bg-primary px-5 py-4 text-primary-foreground">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                  <Stethoscope className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Clara · Health Assistant</p>
                  <p className="text-xs text-primary-foreground/80">
                    Online · replies instantly
                  </p>
                </div>
              </div>
              <CardContent className="space-y-3 bg-secondary/30 p-5">
                <div className="max-w-[85%] rounded-2xl rounded-bl-sm border border-border bg-background px-3.5 py-2.5 text-sm shadow-sm">
                  Hi! I&apos;m Clara. Tell me what&apos;s going on and I&apos;ll
                  help you figure out the next step. 💙
                </div>
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-3.5 py-2.5 text-sm text-primary-foreground shadow-sm">
                  I&apos;ve had a sore throat and mild fever for two days.
                </div>
                <div className="max-w-[90%] rounded-2xl rounded-bl-sm border border-border bg-background px-3.5 py-2.5 text-sm shadow-sm">
                  That&apos;s often viral and improves on its own, but a fever
                  with throat pain can sometimes need a strep test. I&apos;d
                  suggest a quick visit — want me to help you book one?
                </div>
                <div className="flex gap-2 pt-1">
                  <Button asChild size="sm" className="rounded-full">
                    <Link href="/book">Book a visit</Link>
                  </Button>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="rounded-full"
                  >
                    <Link href="/portal">My results</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-background">
        <div className="container grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-bold text-primary">{s.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="container py-20 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <Badge className="mb-4">Our Services</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Comprehensive care, all under one roof
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From your annual physical to managing a long-term condition, our team
            and technology work together to keep you well.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <Card
              key={service.title}
              className="group transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-md"
            >
              <CardContent className="p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <service.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-secondary/40 py-20 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="accent" className="mb-4">
              How it works
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Care that starts before you arrive
            </h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <div key={step.title} className="relative text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
                  <step.icon className="h-7 w-7" />
                </span>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-accent">
                  Step {i + 1}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-20 md:py-24">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground md:px-16">
          <div className="bg-grid absolute inset-0 opacity-20" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to feel your best?
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/85">
              Booking takes under two minutes. Same-week appointments and
              telehealth available.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" variant="accent">
                <Link href="/book">
                  Book your visit
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground"
              >
                <Link href="/portal">Explore the portal</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

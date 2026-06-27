"use client";

import Link from "next/link";
import { HeartPulse, MapPin, Phone, Clock, Mail } from "lucide-react";

import { useClinicConfig } from "@/lib/clinic-config";

export function SiteFooter() {
  const config = useClinicConfig();

  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="container grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <HeartPulse className="h-5 w-5" />
            </span>
            <span className="text-lg font-semibold text-primary">
              {config.clinicName}
            </span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            {config.tagline}. Compassionate, technology-forward primary care for
            the whole family.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground">Visit</h4>
          <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{config.address}</span>
            </li>
            <li className="flex gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{config.hours}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground">Contact</h4>
          <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{config.phone}</span>
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{config.email}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground">Quick Links</h4>
          <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link href="/book" className="hover:text-primary">
                Book an Appointment
              </Link>
            </li>
            <li>
              <Link href="/portal" className="hover:text-primary">
                Patient Portal
              </Link>
            </li>
            <li>
              <Link href="/settings" className="hover:text-primary">
                Clinic Settings
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="container flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {config.clinicName}. This is a demonstration website, not a real
            medical provider.
          </p>
          <p>Information provided is not a substitute for professional care.</p>
        </div>
      </div>
    </footer>
  );
}

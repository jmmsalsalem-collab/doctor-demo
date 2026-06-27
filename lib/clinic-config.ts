"use client";

import { useEffect, useState } from "react";

export type Doctor = {
  name: string;
  specialty: string;
};

export type ClinicConfig = {
  clinicName: string;
  tagline: string;
  primaryColor: string; // hex, e.g. "#1b3b5f"
  phone: string;
  address: string;
  hours: string;
  email: string;
  doctors: Doctor[];
  specialties: string[];
};

export const DEFAULT_CONFIG: ClinicConfig = {
  clinicName: "ClearHealth Clinic",
  tagline: "Modern Care, Powered by AI",
  primaryColor: "#1b3b5f",
  phone: "(415) 555-0142",
  address: "248 Wellness Avenue, Suite 100, San Francisco, CA 94107",
  hours: "Mon–Fri 8:00am–6:00pm · Sat 9:00am–1:00pm · Sun Closed",
  email: "care@clearhealthclinic.com",
  doctors: [
    { name: "Dr. Amara Okafor", specialty: "General Practice" },
    { name: "Dr. Daniel Reyes", specialty: "Preventive Care" },
    { name: "Dr. Sofia Linden", specialty: "Chronic Disease Management" },
    { name: "Dr. Marcus Hale", specialty: "Mental Wellness" },
    { name: "Dr. Priya Nair", specialty: "Telehealth" },
  ],
  specialties: [
    "General Practice",
    "Preventive Care",
    "Chronic Disease Management",
    "Mental Wellness",
    "Lab Work",
    "Telehealth",
  ],
};

const STORAGE_KEY = "clearhealth.config.v1";

export function loadConfig(): ClinicConfig {
  if (typeof window === "undefined") return DEFAULT_CONFIG;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_CONFIG, ...parsed };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function saveConfig(config: ClinicConfig) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  window.dispatchEvent(new CustomEvent("clinic-config-change"));
}

export function resetConfig() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent("clinic-config-change"));
}

/**
 * React hook that reads the clinic config from localStorage and keeps it in
 * sync across tabs and in-app edits.
 */
export function useClinicConfig(): ClinicConfig {
  const [config, setConfig] = useState<ClinicConfig>(DEFAULT_CONFIG);

  useEffect(() => {
    setConfig(loadConfig());
    const sync = () => setConfig(loadConfig());
    window.addEventListener("clinic-config-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("clinic-config-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return config;
}

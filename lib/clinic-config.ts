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
  insuranceProviders: string[];
  // AI integration (visual/demo only — never used to make real API calls)
  aiApiKey: string;
  aiModel: string;
  aiEnabled: boolean;
};

export const DEFAULT_CONFIG: ClinicConfig = {
  clinicName: "ClearHealth Clinic",
  tagline: "Premium Care, Kuwait City",
  primaryColor: "#0A1628",
  phone: "+965 2225 0142",
  address: "Sharq, Block 5, Kuwait City, Kuwait",
  hours: "Sun–Thu 8:00am–8:00pm · Sat 9:00am–2:00pm",
  email: "care@clearhealth.kw",
  doctors: [
    { name: "Dr. Khaled Al-Hashem", specialty: "Internal Medicine" },
    { name: "Dr. Fatima Al-Sabah", specialty: "Family Medicine" },
    { name: "Dr. Yousef Al-Otaibi", specialty: "Endocrinology" },
    { name: "Dr. Mona Al-Rashid", specialty: "Psychiatry" },
    { name: "Dr. Ahmad Al-Failakawi", specialty: "Family Medicine · Telehealth" },
    { name: "Layla Al-Mutairi, NP", specialty: "Primary Care" },
  ],
  specialties: [
    "Internal Medicine",
    "Family Medicine",
    "Endocrinology",
    "Psychiatry",
    "Pediatrics",
    "Telehealth",
  ],
  insuranceProviders: [
    "Gulf Insurance Group",
    "Al-Ahleia Insurance",
    "Warba Insurance",
    "Bupa Arabia",
    "AXA Gulf",
    "MetLife Gulf",
    "Kuwait Insurance Co.",
    "Self-pay",
  ],
  aiApiKey: "",
  aiModel: "claude-sonnet-4-6",
  aiEnabled: false,
};

const STORAGE_KEY = "clearhealth.config.v2";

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

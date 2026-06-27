"use client";

import { useEffect } from "react";

import { useClinicConfig } from "@/lib/clinic-config";
import { hexToHslString } from "@/lib/utils";

/**
 * Applies the user-configured primary color (from Settings/localStorage) to the
 * document's CSS variables so the whole theme updates live, and keeps the
 * browser tab title in sync with the clinic name.
 */
export function ThemeApplier() {
  const config = useClinicConfig();

  useEffect(() => {
    const hsl = hexToHslString(config.primaryColor);
    if (hsl) {
      document.documentElement.style.setProperty("--primary", hsl);
    }
    document.title = `${config.clinicName} — ${config.tagline}`;
  }, [config.primaryColor, config.clinicName, config.tagline]);

  return null;
}

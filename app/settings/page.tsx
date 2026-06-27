"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, RotateCcw, Check, Settings2, Palette } from "lucide-react";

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
import { Badge } from "@/components/ui/badge";
import {
  ClinicConfig,
  DEFAULT_CONFIG,
  loadConfig,
  saveConfig,
  resetConfig,
} from "@/lib/clinic-config";

const COLOR_PRESETS = [
  { name: "Navy", value: "#1b3b5f" },
  { name: "Teal", value: "#0f766e" },
  { name: "Indigo", value: "#3730a3" },
  { name: "Forest", value: "#166534" },
  { name: "Plum", value: "#6b21a8" },
  { name: "Slate", value: "#334155" },
];

export default function SettingsPage() {
  const [config, setConfig] = useState<ClinicConfig>(DEFAULT_CONFIG);
  const [saved, setSaved] = useState(false);
  const [newSpecialty, setNewSpecialty] = useState("");

  useEffect(() => {
    setConfig(loadConfig());
  }, []);

  const update = <K extends keyof ClinicConfig>(
    key: K,
    value: ClinicConfig[K]
  ) => {
    setConfig((c) => ({ ...c, [key]: value }));
    setSaved(false);
  };

  const updateDoctor = (index: number, field: "name" | "specialty", value: string) => {
    setConfig((c) => {
      const doctors = [...c.doctors];
      doctors[index] = { ...doctors[index], [field]: value };
      return { ...c, doctors };
    });
    setSaved(false);
  };

  const addDoctor = () =>
    update("doctors", [...config.doctors, { name: "", specialty: "" }]);

  const removeDoctor = (index: number) =>
    update(
      "doctors",
      config.doctors.filter((_, i) => i !== index)
    );

  const addSpecialty = () => {
    const value = newSpecialty.trim();
    if (!value || config.specialties.includes(value)) return;
    update("specialties", [...config.specialties, value]);
    setNewSpecialty("");
  };

  const removeSpecialty = (value: string) =>
    update(
      "specialties",
      config.specialties.filter((s) => s !== value)
    );

  const handleSave = () => {
    const cleaned: ClinicConfig = {
      ...config,
      doctors: config.doctors.filter((d) => d.name.trim()),
      specialties: config.specialties.filter((s) => s.trim()),
    };
    saveConfig(cleaned);
    setConfig(cleaned);
    setSaved(true);
  };

  const handleReset = () => {
    resetConfig();
    setConfig(DEFAULT_CONFIG);
    setSaved(false);
  };

  return (
    <div className="bg-secondary/30">
      <div className="container max-w-4xl py-14">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Badge variant="accent" className="mb-3 gap-1.5">
              <Settings2 className="h-3.5 w-3.5" />
              Template settings
            </Badge>
            <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Customize this clinic
            </h1>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Tailor the demo to any practice. Changes are saved to your browser
              (localStorage) and instantly update the whole site.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Branding */}
          <Card>
            <CardHeader>
              <CardTitle>Brand & identity</CardTitle>
              <CardDescription>
                The name and tagline shown across the site.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="clinicName">Clinic name</Label>
                  <Input
                    id="clinicName"
                    value={config.clinicName}
                    onChange={(e) => update("clinicName", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tagline">Tagline</Label>
                  <Input
                    id="tagline"
                    value={config.tagline}
                    onChange={(e) => update("tagline", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Palette className="h-4 w-4" />
                  Primary color
                </Label>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="color"
                    value={config.primaryColor}
                    onChange={(e) => update("primaryColor", e.target.value)}
                    className="h-10 w-14 cursor-pointer rounded-lg border border-input bg-background p-1"
                    aria-label="Primary color"
                  />
                  <Input
                    value={config.primaryColor}
                    onChange={(e) => update("primaryColor", e.target.value)}
                    className="w-32 font-mono"
                  />
                  <div className="flex flex-wrap gap-2">
                    {COLOR_PRESETS.map((preset) => (
                      <button
                        key={preset.value}
                        type="button"
                        onClick={() => update("primaryColor", preset.value)}
                        title={preset.name}
                        className="h-8 w-8 rounded-full border-2 border-background shadow ring-1 ring-border transition-transform hover:scale-110"
                        style={{ backgroundColor: preset.value }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card>
            <CardHeader>
              <CardTitle>Contact & hours</CardTitle>
              <CardDescription>
                Displayed in the header, footer, and booking page.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={config.phone}
                    onChange={(e) => update("phone", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    value={config.email}
                    onChange={(e) => update("email", e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={config.address}
                  onChange={(e) => update("address", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hours">Hours</Label>
                <Input
                  id="hours"
                  value={config.hours}
                  onChange={(e) => update("hours", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Doctors */}
          <Card>
            <CardHeader>
              <CardTitle>Care team</CardTitle>
              <CardDescription>
                The doctors patients can choose when booking.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {config.doctors.map((doctor, i) => (
                <div key={i} className="flex gap-3">
                  <Input
                    placeholder="Doctor name"
                    value={doctor.name}
                    onChange={(e) => updateDoctor(i, "name", e.target.value)}
                  />
                  <Input
                    placeholder="Specialty"
                    value={doctor.specialty}
                    onChange={(e) =>
                      updateDoctor(i, "specialty", e.target.value)
                    }
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeDoctor(i)}
                    aria-label="Remove doctor"
                    className="shrink-0 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addDoctor}
              >
                <Plus className="h-4 w-4" />
                Add doctor
              </Button>
            </CardContent>
          </Card>

          {/* Specialties */}
          <Card>
            <CardHeader>
              <CardTitle>Specialties & services</CardTitle>
              <CardDescription>
                Offered services, shown on booking and used as tags.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {config.specialties.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 py-1 pl-3 pr-1.5 text-sm font-medium text-primary"
                  >
                    {s}
                    <button
                      type="button"
                      onClick={() => removeSpecialty(s)}
                      className="flex h-5 w-5 items-center justify-center rounded-full hover:bg-primary/15"
                      aria-label={`Remove ${s}`}
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                <Input
                  placeholder="Add a specialty…"
                  value={newSpecialty}
                  onChange={(e) => setNewSpecialty(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSpecialty();
                    }
                  }}
                />
                <Button type="button" variant="outline" onClick={addSpecialty}>
                  <Plus className="h-4 w-4" />
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sticky action bar */}
        <div className="sticky bottom-4 mt-8">
          <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-background/95 p-4 shadow-lg backdrop-blur">
            <Button variant="ghost" onClick={handleReset} className="text-muted-foreground">
              <RotateCcw className="h-4 w-4" />
              Reset to defaults
            </Button>
            <div className="flex items-center gap-3">
              {saved && (
                <span className="flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                  <Check className="h-4 w-4" />
                  Saved
                </span>
              )}
              <Button onClick={handleSave} size="lg">
                Save changes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

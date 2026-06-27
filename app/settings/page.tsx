"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  RotateCcw,
  Check,
  Palette,
  Sparkles,
  Eye,
  EyeOff,
  CheckCircle2,
  Lock,
} from "lucide-react";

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
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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

const AI_MODELS = [
  { value: "claude-sonnet-4-6", label: "Claude Sonnet 4.6 (recommended)" },
  { value: "claude-opus-4-8", label: "Claude Opus 4.8" },
  { value: "claude-haiku-4-5", label: "Claude Haiku 4.5" },
];

export default function SettingsPage() {
  const [config, setConfig] = useState<ClinicConfig>(DEFAULT_CONFIG);
  const [saved, setSaved] = useState(false);
  const [newSpecialty, setNewSpecialty] = useState("");
  const [newInsurance, setNewInsurance] = useState("");
  const [showKey, setShowKey] = useState(false);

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

  const updateDoctor = (
    index: number,
    field: "name" | "specialty",
    value: string
  ) => {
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
    update("doctors", config.doctors.filter((_, i) => i !== index));

  const addToList = (
    key: "specialties" | "insuranceProviders",
    value: string,
    reset: () => void
  ) => {
    const v = value.trim();
    if (!v || config[key].includes(v)) return;
    update(key, [...config[key], v]);
    reset();
  };
  const removeFromList = (
    key: "specialties" | "insuranceProviders",
    value: string
  ) => update(key, config[key].filter((s) => s !== value));

  const handleSave = () => {
    const cleaned: ClinicConfig = {
      ...config,
      doctors: config.doctors.filter((d) => d.name.trim()),
      specialties: config.specialties.filter((s) => s.trim()),
      insuranceProviders: config.insuranceProviders.filter((s) => s.trim()),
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

  const aiActive = config.aiEnabled && config.aiApiKey.trim().length > 0;

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-24">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Settings
        </h1>
        <p className="text-sm text-muted-foreground">
          Customize this CRM for any practice. Changes save to your browser
          (localStorage) and update the app live.
        </p>
      </div>

      {/* Branding */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Clinic & Branding</CardTitle>
          <CardDescription>Identity shown across the CRM.</CardDescription>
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
              Color theme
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
                {COLOR_PRESETS.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => update("primaryColor", p.value)}
                    title={p.name}
                    className="h-8 w-8 rounded-full border-2 border-background shadow ring-1 ring-border transition-transform hover:scale-110"
                    style={{ backgroundColor: p.value }}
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
          <CardTitle className="text-base">Contact & Hours</CardTitle>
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
          <CardTitle className="text-base">Providers</CardTitle>
          <CardDescription>Doctors and clinicians in the roster.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {config.doctors.map((doctor, i) => (
            <div key={i} className="flex gap-3">
              <Input
                placeholder="Provider name"
                value={doctor.name}
                onChange={(e) => updateDoctor(i, "name", e.target.value)}
              />
              <Input
                placeholder="Specialty"
                value={doctor.specialty}
                onChange={(e) => updateDoctor(i, "specialty", e.target.value)}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeDoctor(i)}
                aria-label="Remove provider"
                className="shrink-0 text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button type="button" variant="outline" size="sm" onClick={addDoctor}>
            <Plus className="h-4 w-4" />
            Add provider
          </Button>
        </CardContent>
      </Card>

      {/* Specialties */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Specialties</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <ChipList
            items={config.specialties}
            onRemove={(v) => removeFromList("specialties", v)}
          />
          <AddRow
            value={newSpecialty}
            setValue={setNewSpecialty}
            placeholder="Add a specialty…"
            onAdd={() =>
              addToList("specialties", newSpecialty, () => setNewSpecialty(""))
            }
          />
        </CardContent>
      </Card>

      {/* Insurance */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Insurance Providers Accepted</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <ChipList
            items={config.insuranceProviders}
            onRemove={(v) => removeFromList("insuranceProviders", v)}
          />
          <AddRow
            value={newInsurance}
            setValue={setNewInsurance}
            placeholder="Add an insurance provider…"
            onAdd={() =>
              addToList("insuranceProviders", newInsurance, () =>
                setNewInsurance("")
              )
            }
          />
        </CardContent>
      </Card>

      {/* AI Integration */}
      <Card className="border-primary/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="h-4 w-4 text-accent" />
              AI Integration
            </CardTitle>
            {aiActive ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Active
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">
                <Lock className="h-3 w-3" />
                Inactive
              </span>
            )}
          </div>
          <CardDescription>
            Power the ClearHealth AI Agent with your own Anthropic key.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="apiKey">Anthropic API Key</Label>
            <div className="relative">
              <Input
                id="apiKey"
                type={showKey ? "text" : "password"}
                placeholder="sk-ant-api03-…"
                className="pr-10 font-mono"
                value={config.aiApiKey}
                onChange={(e) => update("aiApiKey", e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowKey((v) => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
                aria-label={showKey ? "Hide key" : "Show key"}
              >
                {showKey ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            <p className="text-xs text-muted-foreground">
              Your key is stored locally and never sent to our servers. Get a key
              at{" "}
              <a
                href="https://console.anthropic.com"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-primary hover:underline"
              >
                console.anthropic.com
              </a>
              .
            </p>
          </div>

          <div className="space-y-2">
            <Label>AI Model</Label>
            <Select
              value={config.aiModel}
              onValueChange={(v) => update("aiModel", v)}
            >
              <SelectTrigger className="sm:w-80">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {AI_MODELS.map((m) => (
                  <SelectItem key={m.value} value={m.value}>
                    {m.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border p-4">
            <div>
              <Label htmlFor="aiEnabled" className="cursor-pointer">
                Enable AI Assistant
              </Label>
              <p className="text-xs text-muted-foreground">
                Show the assistant as active and unlock the chat input.
              </p>
            </div>
            <Switch
              id="aiEnabled"
              checked={config.aiEnabled}
              onCheckedChange={(v) => update("aiEnabled", v)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Sticky save bar */}
      <div className="fixed inset-x-0 bottom-4 z-30 px-4 sm:left-64 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 rounded-xl border border-border bg-background/95 p-4 shadow-lg backdrop-blur">
          <Button
            variant="ghost"
            onClick={handleReset}
            className="text-muted-foreground"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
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
  );
}

function ChipList({
  items,
  onRemove,
}: {
  items: string[];
  onRemove: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((s) => (
        <span
          key={s}
          className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 py-1 pl-3 pr-1.5 text-sm font-medium text-primary"
        >
          {s}
          <button
            type="button"
            onClick={() => onRemove(s)}
            className="flex h-5 w-5 items-center justify-center rounded-full hover:bg-primary/15"
            aria-label={`Remove ${s}`}
          >
            <Trash2 className="h-3 w-3" />
          </button>
        </span>
      ))}
    </div>
  );
}

function AddRow({
  value,
  setValue,
  placeholder,
  onAdd,
}: {
  value: string;
  setValue: (v: string) => void;
  placeholder: string;
  onAdd: () => void;
}) {
  return (
    <div className="flex gap-3">
      <Input
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            onAdd();
          }
        }}
      />
      <Button type="button" variant="outline" onClick={onAdd}>
        <Plus className="h-4 w-4" />
        Add
      </Button>
    </div>
  );
}

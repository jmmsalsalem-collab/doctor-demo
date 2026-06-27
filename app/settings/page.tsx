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
import { useLanguage } from "@/lib/i18n";
import {
  ClinicConfig,
  DEFAULT_CONFIG,
  loadConfig,
  saveConfig,
  resetConfig,
} from "@/lib/clinic-config";

const COLOR_PRESETS = [
  { name: "Navy", value: "#0A1628" },
  { name: "Teal", value: "#0D9488" },
  { name: "Royal", value: "#1E3A8A" },
  { name: "Emerald", value: "#065F46" },
  { name: "Plum", value: "#6B21A8" },
  { name: "Slate", value: "#334155" },
];

const AI_MODELS = [
  { value: "claude-sonnet-4-6", label: "Claude Sonnet 4.6" },
  { value: "claude-opus-4-8", label: "Claude Opus 4.8" },
  { value: "claude-haiku-4-5", label: "Claude Haiku 4.5" },
];

export default function SettingsPage() {
  const { t } = useLanguage();
  const [config, setConfig] = useState<ClinicConfig>(DEFAULT_CONFIG);
  const [saved, setSaved] = useState(false);
  const [newSpecialty, setNewSpecialty] = useState("");
  const [newInsurance, setNewInsurance] = useState("");
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    setConfig(loadConfig());
  }, []);

  const update = <K extends keyof ClinicConfig>(key: K, value: ClinicConfig[K]) => {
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
  const removeFromList = (key: "specialties" | "insuranceProviders", value: string) =>
    update(key, config[key].filter((s) => s !== value));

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
          {t("settings", "title")}
        </h1>
        <p className="text-sm text-muted-foreground">{t("settings", "subtitle")}</p>
      </div>

      {/* Branding */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t("settings", "branding")}</CardTitle>
          <CardDescription>{t("settings", "brandingDesc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="clinicName">{t("settings", "clinicName")}</Label>
              <Input
                id="clinicName"
                value={config.clinicName}
                onChange={(e) => update("clinicName", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tagline">{t("settings", "tagline")}</Label>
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
              {t("settings", "colorTheme")}
            </Label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="color"
                value={config.primaryColor}
                onChange={(e) => update("primaryColor", e.target.value)}
                className="h-10 w-14 cursor-pointer rounded-lg border border-input bg-white p-1"
                aria-label={t("settings", "colorTheme")}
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
                    className="h-8 w-8 rounded-full border-2 border-white shadow ring-1 ring-border transition-transform hover:scale-110"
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
          <CardTitle className="text-base">{t("settings", "contactHours")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="phone">{t("settings", "phone")}</Label>
              <Input
                id="phone"
                value={config.phone}
                onChange={(e) => update("phone", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">{t("settings", "email")}</Label>
              <Input
                id="email"
                value={config.email}
                onChange={(e) => update("email", e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">{t("settings", "address")}</Label>
            <Input
              id="address"
              value={config.address}
              onChange={(e) => update("address", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="hours">{t("settings", "hours")}</Label>
            <Input
              id="hours"
              value={config.hours}
              onChange={(e) => update("hours", e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Providers */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t("settings", "providers")}</CardTitle>
          <CardDescription>{t("settings", "providersDesc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {config.doctors.map((doctor, i) => (
            <div key={i} className="flex gap-3">
              <Input
                placeholder={t("settings", "providerName")}
                value={doctor.name}
                onChange={(e) => updateDoctor(i, "name", e.target.value)}
              />
              <Input
                placeholder={t("settings", "specialty")}
                value={doctor.specialty}
                onChange={(e) => updateDoctor(i, "specialty", e.target.value)}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeDoctor(i)}
                aria-label="Remove"
                className="shrink-0 text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button type="button" variant="outline" size="sm" onClick={addDoctor}>
            <Plus className="h-4 w-4" />
            {t("settings", "addProvider")}
          </Button>
        </CardContent>
      </Card>

      {/* Specialties */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t("settings", "specialties")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <ChipList
            items={config.specialties}
            onRemove={(v) => removeFromList("specialties", v)}
          />
          <AddRow
            value={newSpecialty}
            setValue={setNewSpecialty}
            placeholder={t("settings", "addSpecialty")}
            addLabel={t("common", "add")}
            onAdd={() =>
              addToList("specialties", newSpecialty, () => setNewSpecialty(""))
            }
          />
        </CardContent>
      </Card>

      {/* Insurance */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t("settings", "insurance")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <ChipList
            items={config.insuranceProviders}
            onRemove={(v) => removeFromList("insuranceProviders", v)}
          />
          <AddRow
            value={newInsurance}
            setValue={setNewInsurance}
            placeholder={t("settings", "addInsurance")}
            addLabel={t("common", "add")}
            onAdd={() =>
              addToList("insuranceProviders", newInsurance, () => setNewInsurance(""))
            }
          />
        </CardContent>
      </Card>

      {/* AI Integration */}
      <Card className="border-[#0A1628]/15">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="h-4 w-4 text-accent" />
              {t("settings", "aiIntegration")}
            </CardTitle>
            {aiActive ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t("settings", "active")}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">
                <Lock className="h-3 w-3" />
                {t("settings", "inactive")}
              </span>
            )}
          </div>
          <CardDescription>{t("settings", "aiDesc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="apiKey">{t("settings", "apiKey")}</Label>
            <div className="relative">
              <Input
                id="apiKey"
                type={showKey ? "text" : "password"}
                placeholder="sk-ant-api03-…"
                className="pe-10 font-mono"
                value={config.aiApiKey}
                onChange={(e) => update("aiApiKey", e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowKey((v) => !v)}
                className="absolute end-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
                aria-label="Toggle key visibility"
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="text-xs text-muted-foreground">
              {t("settings", "keyHelper")}{" "}
              <a
                href="https://console.anthropic.com"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-accent hover:underline"
              >
                console.anthropic.com
              </a>
            </p>
          </div>

          <div className="space-y-2">
            <Label>{t("settings", "aiModel")}</Label>
            <Select value={config.aiModel} onValueChange={(v) => update("aiModel", v)}>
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
                {t("settings", "enableAssistant")}
              </Label>
              <p className="text-xs text-muted-foreground">
                {t("settings", "enableDesc")}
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
      <div className="fixed inset-x-0 bottom-4 z-30 px-4 sm:px-6 lg:ps-72 lg:pe-8">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 rounded-xl border border-border bg-white/95 p-4 shadow-lg backdrop-blur">
          <Button variant="ghost" onClick={handleReset} className="text-muted-foreground">
            <RotateCcw className="h-4 w-4" />
            {t("common", "reset")}
          </Button>
          <div className="flex items-center gap-3">
            {saved && (
              <span className="flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                <Check className="h-4 w-4" />
                {t("common", "saved")}
              </span>
            )}
            <Button onClick={handleSave} size="lg">
              {t("common", "save")}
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
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0A1628]/[0.07] py-1 pe-1.5 ps-3 text-sm font-medium text-[#0A1628]"
        >
          {s}
          <button
            type="button"
            onClick={() => onRemove(s)}
            className="flex h-5 w-5 items-center justify-center rounded-full hover:bg-[#0A1628]/10"
            aria-label="Remove"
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
  addLabel,
  onAdd,
}: {
  value: string;
  setValue: (v: string) => void;
  placeholder: string;
  addLabel: string;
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
        {addLabel}
      </Button>
    </div>
  );
}

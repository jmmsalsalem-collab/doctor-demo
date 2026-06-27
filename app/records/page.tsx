"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  FileText,
  FlaskConical,
  Scan,
  Share2,
  FileSignature,
  Download,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/lib/i18n";
import { ALL_RECORDS, formatDate, type DocType } from "@/lib/data";

const TYPES: DocType[] = ["Visit Note", "Lab Result", "Imaging", "Referral", "Consent"];

const TYPE_ICON: Record<string, React.ElementType> = {
  "Visit Note": FileText,
  "Lab Result": FlaskConical,
  Imaging: Scan,
  Referral: Share2,
  Consent: FileSignature,
};

const TYPE_COLOR: Record<string, string> = {
  "Visit Note": "bg-blue-50 text-blue-600",
  "Lab Result": "bg-emerald-50 text-emerald-600",
  Imaging: "bg-violet-50 text-violet-600",
  Referral: "bg-amber-50 text-amber-600",
  Consent: "bg-slate-100 text-slate-600",
};

export default function RecordsPage() {
  const { t, loc, lang } = useLanguage();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_RECORDS.filter((r) => {
      const matchesQuery =
        !q ||
        r.title.en.toLowerCase().includes(q) ||
        r.title.ar.includes(query.trim()) ||
        r.patient.en.toLowerCase().includes(q) ||
        r.patient.ar.includes(query.trim()) ||
        r.id.toLowerCase().includes(q);
      const matchesType = type === "all" || r.type === type;
      return matchesQuery && matchesType;
    });
  }, [query, type, lang]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          {t("records", "title")}
        </h1>
        <p className="text-sm text-muted-foreground">
          {ALL_RECORDS.length} {t("records", "subtitle")}
        </p>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={t("records", "search")}
                className="ps-9"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger className="sm:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("records", "allTypes")}</SelectItem>
                {TYPES.map((tp) => (
                  <SelectItem key={tp} value={tp}>
                    {t("docType", tp)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-2">
        {filtered.map((r) => {
          const Icon = TYPE_ICON[r.type] ?? FileText;
          return (
            <Card key={r.id}>
              <CardContent className="flex items-center justify-between gap-4 p-4">
                <div className="flex min-w-0 items-center gap-4">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${TYPE_COLOR[r.type]}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-medium text-foreground">
                      {loc(r.title)}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      <span className="font-mono">{r.id}</span> ·{" "}
                      <Link
                        href={`/patients/${r.patientId}`}
                        className="hover:text-accent"
                      >
                        {loc(r.patient)}
                      </Link>{" "}
                      · {loc(r.provider)}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <div className="hidden text-end sm:block">
                    <p className="text-xs font-medium text-muted-foreground">
                      {t("docType", r.type)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(r.date, lang)}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon" aria-label={t("common", "download")}>
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {filtered.length === 0 && (
          <Card>
            <CardContent className="py-10 text-center text-sm text-muted-foreground">
              {t("common", "noMatch")}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

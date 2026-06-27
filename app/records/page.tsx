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
import { ALL_RECORDS, formatDate } from "@/lib/data";

const TYPES = ["Visit Note", "Lab Result", "Imaging", "Referral", "Consent"];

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
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_RECORDS.filter((r) => {
      const matchesQuery =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.patient.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q);
      const matchesType = type === "all" || r.type === type;
      return matchesQuery && matchesType;
    });
  }, [query, type]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Medical Records
        </h1>
        <p className="text-sm text-muted-foreground">
          {ALL_RECORDS.length} documents · visit notes, labs, imaging & referrals
          (demo data — no real PHI)
        </p>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search documents or patients…"
                className="pl-9"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger className="sm:w-48">
                <SelectValue placeholder="Document type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All types</SelectItem>
                {TYPES.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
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
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-medium text-foreground">
                      {r.title}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {r.id} ·{" "}
                      <Link
                        href={`/patients/${r.patientId}`}
                        className="hover:text-primary"
                      >
                        {r.patient}
                      </Link>{" "}
                      · {r.provider}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <div className="hidden text-right sm:block">
                    <p className="text-xs font-medium text-muted-foreground">
                      {r.type}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(r.date)}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon" aria-label="Download">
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
              No records match your search.
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

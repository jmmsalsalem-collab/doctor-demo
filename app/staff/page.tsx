"use client";

import { useMemo, useState } from "react";
import { UserPlus, Mail, Clock } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/lib/i18n";
import { STAFF } from "@/lib/data";

const ROLE_COLOR: Record<string, string> = {
  MD: "bg-[#0A1628]/10 text-[#0A1628]",
  NP: "bg-teal-50 text-teal-700",
  RN: "bg-violet-50 text-violet-700",
  Admin: "bg-slate-100 text-slate-700",
};

const STATUS_COLOR: Record<string, "success" | "outline" | "warning"> = {
  "On duty": "success",
  "Off today": "outline",
  "On leave": "warning",
};

export default function StaffPage() {
  const { t, loc } = useLanguage();
  const [role, setRole] = useState("all");

  const filtered = useMemo(
    () => (role === "all" ? STAFF : STAFF.filter((s) => s.role === role)),
    [role]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {t("staff", "title")}
          </h1>
          <p className="text-sm text-muted-foreground">
            {STAFF.length} {t("staff", "members")} ·{" "}
            {STAFF.filter((s) => s.status === "On duty").length}{" "}
            {t("staff", "onDutyToday")}
          </p>
        </div>
        <Button>
          <UserPlus className="h-4 w-4" />
          {t("staff", "add")}
        </Button>
      </div>

      <div>
        <Select value={role} onValueChange={setRole}>
          <SelectTrigger className="w-52">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("staff", "allRoles")}</SelectItem>
            <SelectItem value="MD">{t("staff", "physicians")}</SelectItem>
            <SelectItem value="NP">{t("staff", "nps")}</SelectItem>
            <SelectItem value="RN">{t("staff", "rns")}</SelectItem>
            <SelectItem value="Admin">{t("staff", "admin")}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((s) => (
          <Card key={s.id} className="transition-shadow hover:shadow-md">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0A1628] text-sm font-semibold text-white">
                    {s.initials}
                  </span>
                  <div>
                    <p className="font-semibold text-foreground">{loc(s.name)}</p>
                    <p className="text-sm text-muted-foreground">
                      {loc(s.specialty)}
                    </p>
                  </div>
                </div>
                <Badge variant={STATUS_COLOR[s.status]}>
                  {t("staffStatus", s.status)}
                </Badge>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <span
                  className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${ROLE_COLOR[s.role]}`}
                >
                  {s.role}
                </span>
                <span className="text-xs text-muted-foreground">
                  {t("role", s.role)}
                </span>
              </div>

              <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4 shrink-0 text-accent" />
                  {loc(s.schedule)}
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  <span className="truncate font-mono text-xs">{s.email}</span>
                </p>
              </div>

              {s.role !== "Admin" && (
                <div className="mt-4 flex items-center justify-between rounded-lg bg-secondary px-3 py-2">
                  <span className="text-xs text-muted-foreground">
                    {t("staff", "patientsThisMonth")}
                  </span>
                  <span className="tabular text-lg font-bold text-foreground">
                    {s.patientsThisMonth}
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

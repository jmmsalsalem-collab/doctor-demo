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
import { STAFF } from "@/lib/data";

const ROLE_LABEL: Record<string, string> = {
  MD: "Physician",
  NP: "Nurse Practitioner",
  RN: "Registered Nurse",
  Admin: "Administrative",
};

const ROLE_COLOR: Record<string, string> = {
  MD: "bg-primary/10 text-primary",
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
            Doctors & Staff
          </h1>
          <p className="text-sm text-muted-foreground">
            {STAFF.length} team members · {STAFF.filter((s) => s.status === "On duty").length} on
            duty today
          </p>
        </div>
        <Button>
          <UserPlus className="h-4 w-4" />
          Add Staff
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <Select value={role} onValueChange={setRole}>
          <SelectTrigger className="w-52">
            <SelectValue placeholder="Role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All roles</SelectItem>
            <SelectItem value="MD">Physicians (MD)</SelectItem>
            <SelectItem value="NP">Nurse Practitioners</SelectItem>
            <SelectItem value="RN">Registered Nurses</SelectItem>
            <SelectItem value="Admin">Administrative</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((s) => {
          const initials = s.name
            .replace(/^Dr\.\s*/, "")
            .split(" ")
            .map((n) => n[0])
            .slice(0, 2)
            .join("");
          return (
            <Card key={s.id} className="transition-shadow hover:shadow-md">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                      {initials}
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">{s.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {s.specialty}
                      </p>
                    </div>
                  </div>
                  <Badge variant={STATUS_COLOR[s.status]}>{s.status}</Badge>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${ROLE_COLOR[s.role]}`}
                  >
                    {s.role}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {ROLE_LABEL[s.role]}
                  </span>
                </div>

                <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                  <p className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4 shrink-0 text-accent" />
                    {s.schedule}
                  </p>
                  <p className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4 shrink-0 text-accent" />
                    <span className="truncate">{s.email}</span>
                  </p>
                </div>

                {s.role !== "Admin" && (
                  <div className="mt-4 flex items-center justify-between rounded-lg bg-secondary/50 px-3 py-2">
                    <span className="text-xs text-muted-foreground">
                      Patients this month
                    </span>
                    <span className="text-lg font-bold text-foreground">
                      {s.patientsThisMonth}
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

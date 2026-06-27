"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, UserPlus, ChevronRight, ChevronLeft } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/lib/i18n";
import { PATIENTS, INSURANCE_PROVIDERS, formatDate, formatKWD } from "@/lib/data";

export default function PatientsPage() {
  const { t, loc, lang } = useLanguage();
  const [query, setQuery] = useState("");
  const [insurance, setInsurance] = useState("all");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PATIENTS.filter((p) => {
      const matchesQuery =
        !q ||
        p.name.en.toLowerCase().includes(q) ||
        p.name.ar.includes(query.trim()) ||
        p.id.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.phone.includes(q);
      const matchesInsurance = insurance === "all" || p.insurance === insurance;
      const matchesStatus = status === "all" || p.status === status;
      return matchesQuery && matchesInsurance && matchesStatus;
    });
  }, [query, insurance, status, lang]);

  const Chevron = lang === "ar" ? ChevronLeft : ChevronRight;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {t("patients", "title")}
          </h1>
          <p className="text-sm text-muted-foreground">
            {PATIENTS.length} {t("patients", "subtitle")}
          </p>
        </div>
        <Button>
          <UserPlus className="h-4 w-4" />
          {t("patients", "add")}
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={t("patients", "search")}
                className="ps-9"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Select value={insurance} onValueChange={setInsurance}>
              <SelectTrigger className="sm:w-56">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("patients", "allInsurance")}</SelectItem>
                {INSURANCE_PROVIDERS.map((i) => (
                  <SelectItem key={i} value={i}>
                    {i}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="sm:w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("patients", "allStatus")}</SelectItem>
                <SelectItem value="Active">{t("patients", "active")}</SelectItem>
                <SelectItem value="Inactive">{t("patients", "inactive")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <Table className="zebra">
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>{t("patients", "id")}</TableHead>
                <TableHead>{t("patients", "name")}</TableHead>
                <TableHead className="hidden sm:table-cell">{t("patients", "dob")}</TableHead>
                <TableHead className="hidden md:table-cell">{t("patients", "phone")}</TableHead>
                <TableHead className="hidden lg:table-cell">{t("patients", "insurance")}</TableHead>
                <TableHead className="hidden lg:table-cell">{t("patients", "lastVisit")}</TableHead>
                <TableHead className="hidden xl:table-cell">{t("patients", "nextAppt")}</TableHead>
                <TableHead className="text-end">{t("patients", "balance")}</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {p.id}
                  </TableCell>
                  <TableCell>
                    <Link
                      href={`/patients/${p.id}`}
                      className="font-medium text-foreground hover:text-accent"
                    >
                      {loc(p.name)}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      {loc(p.gender)} · {p.age}
                      {t("common", "years")}
                    </p>
                  </TableCell>
                  <TableCell className="hidden text-sm text-muted-foreground sm:table-cell">
                    {formatDate(p.dob, lang)}
                  </TableCell>
                  <TableCell className="hidden font-mono text-xs text-muted-foreground md:table-cell">
                    {p.phone}
                  </TableCell>
                  <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">
                    {p.insurance}
                  </TableCell>
                  <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">
                    {formatDate(p.lastVisit, lang)}
                  </TableCell>
                  <TableCell className="hidden text-sm xl:table-cell">
                    {p.nextAppointment ? (
                      <span className="text-foreground">
                        {formatDate(p.nextAppointment, lang)}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="text-end">
                    <span
                      className={
                        p.balance > 0
                          ? "tabular font-medium text-foreground"
                          : "tabular text-muted-foreground"
                      }
                    >
                      {formatKWD(p.balance, lang)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Link href={`/patients/${p.id}`}>
                      <Chevron className="h-4 w-4 text-muted-foreground" />
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow className="hover:bg-transparent">
                  <TableCell
                    colSpan={9}
                    className="py-10 text-center text-sm text-muted-foreground"
                  >
                    {t("common", "noMatch")}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

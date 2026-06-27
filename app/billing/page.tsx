"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Download, DollarSign, FileCheck2, FileClock, FileX2 } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
import { ClaimStatusBadge } from "@/components/status-badge";
import { useLanguage } from "@/lib/i18n";
import { INVOICE_ROWS, formatKWD, formatKWDk, formatDate } from "@/lib/data";

const STATUSES = ["Submitted", "Approved", "Denied", "Pending"] as const;

export default function BillingPage() {
  const { t, loc, lang } = useLanguage();
  const [filter, setFilter] = useState("all");

  const rows = useMemo(
    () =>
      filter === "all"
        ? INVOICE_ROWS
        : INVOICE_ROWS.filter((r) => r.status === filter),
    [filter]
  );

  const totalBilled = INVOICE_ROWS.reduce((s, r) => s + r.total, 0);
  const outstanding = INVOICE_ROWS.reduce((s, r) => s + r.balance, 0);
  const collected = totalBilled - outstanding;
  const countBy = (s: string) => INVOICE_ROWS.filter((r) => r.status === s).length;

  const SUMMARY = [
    { label: t("billing", "totalBilled"), value: formatKWDk(totalBilled, lang), icon: DollarSign, tone: "text-[#0A1628]" },
    { label: t("billing", "collected"), value: formatKWDk(collected, lang), icon: FileCheck2, tone: "text-emerald-600" },
    { label: t("billing", "outstanding"), value: formatKWDk(outstanding, lang), icon: FileClock, tone: "text-amber-600" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {t("billing", "title")}
          </h1>
          <p className="text-sm text-muted-foreground">
            {INVOICE_ROWS.length} {t("billing", "invoices")} · {countBy("Denied")}{" "}
            {t("billing", "deniedAttention")}
          </p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4" />
          {t("common", "export")}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="space-y-4 lg:col-span-3">
          <div className="flex items-center justify-between">
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("billing", "allClaims")}</SelectItem>
                {STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {t("claimStatus", s)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">
              {t("common", "showing")} {rows.length} {t("common", "of")}{" "}
              {INVOICE_ROWS.length}
            </p>
          </div>

          <Card>
            <CardContent className="p-0">
              <Table className="zebra">
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>{t("billing", "invoiceNo")}</TableHead>
                    <TableHead>{t("billing", "patient")}</TableHead>
                    <TableHead className="hidden md:table-cell">
                      {t("billing", "date")}
                    </TableHead>
                    <TableHead className="hidden lg:table-cell">
                      {t("billing", "services")}
                    </TableHead>
                    <TableHead>{t("billing", "claim")}</TableHead>
                    <TableHead className="text-end">{t("billing", "balance")}</TableHead>
                    <TableHead className="text-end">{t("billing", "total")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((r) => (
                    <TableRow key={r.invoice}>
                      <TableCell className="font-mono text-xs">{r.invoice}</TableCell>
                      <TableCell>
                        <Link
                          href={`/patients/${r.patientId}`}
                          className="font-medium text-foreground hover:text-accent"
                        >
                          {loc(r.patient)}
                        </Link>
                      </TableCell>
                      <TableCell className="hidden text-sm text-muted-foreground md:table-cell">
                        {formatDate(r.date, lang)}
                      </TableCell>
                      <TableCell className="hidden max-w-[240px] text-xs text-muted-foreground lg:table-cell">
                        {loc(r.services)}
                      </TableCell>
                      <TableCell>
                        <ClaimStatusBadge status={r.status} />
                      </TableCell>
                      <TableCell className="text-end">
                        <span
                          className={
                            r.balance > 0
                              ? "tabular font-medium text-foreground"
                              : "tabular text-muted-foreground"
                          }
                        >
                          {formatKWD(r.balance, lang)}
                        </span>
                      </TableCell>
                      <TableCell className="tabular text-end text-sm text-muted-foreground">
                        {formatKWD(r.total, lang)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Summary sidebar */}
        <aside className="space-y-4">
          {SUMMARY.map((s) => (
            <Card key={s.label}>
              <CardContent className="p-5">
                <div className="flex items-center gap-2">
                  <s.icon className={`h-4 w-4 ${s.tone}`} />
                  <p className="text-xs font-medium text-muted-foreground">
                    {s.label}
                  </p>
                </div>
                <p className={`tabular mt-2 text-2xl font-bold ${s.tone}`}>
                  {s.value}
                </p>
              </CardContent>
            </Card>
          ))}

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">
                {t("billing", "claimsByStatus")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {STATUSES.map((s) => {
                const count = countBy(s);
                const pct = Math.round((count / INVOICE_ROWS.length) * 100);
                return (
                  <div key={s}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1.5">
                        {s === "Denied" ? (
                          <FileX2 className="h-3.5 w-3.5 text-red-500" />
                        ) : (
                          <FileCheck2 className="h-3.5 w-3.5 text-muted-foreground" />
                        )}
                        {t("claimStatus", s)}
                      </span>
                      <span className="tabular font-medium text-foreground">
                        {count}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-accent"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}

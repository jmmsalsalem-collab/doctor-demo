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
import { INVOICE_ROWS, formatCurrency, formatCurrencyCents, formatDate } from "@/lib/data";

const STATUSES = ["Submitted", "Approved", "Denied", "Pending"] as const;

export default function BillingPage() {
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
  const countBy = (s: string) =>
    INVOICE_ROWS.filter((r) => r.status === s).length;

  const SUMMARY = [
    {
      label: "Total Billed (Jun)",
      value: formatCurrency(totalBilled),
      icon: DollarSign,
      tone: "text-primary",
    },
    {
      label: "Collected",
      value: formatCurrency(collected),
      icon: FileCheck2,
      tone: "text-emerald-600",
    },
    {
      label: "Outstanding Balance",
      value: formatCurrency(outstanding),
      icon: FileClock,
      tone: "text-amber-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Billing & Claims
          </h1>
          <p className="text-sm text-muted-foreground">
            {INVOICE_ROWS.length} invoices · {countBy("Denied")} denied claims
            need attention
          </p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4" />
          Export
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Invoices */}
        <div className="space-y-4 lg:col-span-3">
          <div className="flex items-center justify-between">
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Claim status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All claims</SelectItem>
                {STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">
              Showing {rows.length} of {INVOICE_ROWS.length}
            </p>
          </div>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>Invoice #</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead className="hidden md:table-cell">Date</TableHead>
                    <TableHead className="hidden lg:table-cell">Services</TableHead>
                    <TableHead>Claim</TableHead>
                    <TableHead className="text-right">Balance</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((r) => (
                    <TableRow key={r.invoice}>
                      <TableCell className="font-mono text-xs">
                        {r.invoice}
                      </TableCell>
                      <TableCell>
                        <Link
                          href={`/patients/${r.patientId}`}
                          className="font-medium text-foreground hover:text-primary"
                        >
                          {r.patient}
                        </Link>
                      </TableCell>
                      <TableCell className="hidden text-sm text-muted-foreground md:table-cell">
                        {formatDate(r.date)}
                      </TableCell>
                      <TableCell className="hidden max-w-[220px] text-xs text-muted-foreground lg:table-cell">
                        {r.services}
                      </TableCell>
                      <TableCell>
                        <ClaimStatusBadge status={r.status} />
                      </TableCell>
                      <TableCell className="text-right">
                        <span
                          className={
                            r.balance > 0
                              ? "font-medium text-foreground"
                              : "text-muted-foreground"
                          }
                        >
                          {formatCurrencyCents(r.balance)}
                        </span>
                      </TableCell>
                      <TableCell className="text-right text-sm text-muted-foreground">
                        {formatCurrencyCents(r.total)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Revenue summary sidebar */}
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
                <p className={`mt-2 text-2xl font-bold ${s.tone}`}>{s.value}</p>
              </CardContent>
            </Card>
          ))}

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Claims by Status</CardTitle>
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
                        {s}
                      </span>
                      <span className="font-medium text-foreground">{count}</span>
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

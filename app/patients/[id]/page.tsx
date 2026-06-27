"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Shield,
  Calendar,
  AlertTriangle,
  Pill,
  FileText,
  Stethoscope,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ClaimStatusBadge, ApptTypeBadge } from "@/components/status-badge";
import { useLanguage } from "@/lib/i18n";
import { getPatient, formatDate, formatKWD } from "@/lib/data";

export default function PatientDetailPage() {
  const params = useParams<{ id: string }>();
  const { t, loc, lang } = useLanguage();
  const patient = getPatient(params.id);
  const [tab, setTab] = useState<string>("overview");

  if (!patient) return notFound();

  const TABS = [
    { key: "overview", label: t("detail", "overview") },
    { key: "visits", label: t("detail", "visits") },
    { key: "prescriptions", label: t("detail", "prescriptions") },
    { key: "documents", label: t("detail", "documents") },
    { key: "billing", label: t("detail", "billing") },
  ];
  const Back = lang === "ar" ? ArrowRight : ArrowLeft;

  return (
    <div className="space-y-6">
      <Link
        href="/patients"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent"
      >
        <Back className="h-4 w-4" />
        {t("detail", "back")}
      </Link>

      {/* Header */}
      <Card>
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0A1628] text-xl font-semibold text-white">
              {patient.initials}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-foreground">
                  {loc(patient.name)}
                </h1>
                <Badge variant={patient.status === "Active" ? "success" : "outline"}>
                  {patient.status === "Active"
                    ? t("patients", "active")
                    : t("patients", "inactive")}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {patient.id} · {loc(patient.gender)} · {patient.age}
                {t("common", "years")} · {formatDate(patient.dob, lang)}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <Stethoscope className="h-3.5 w-3.5 text-accent" />
                {loc(patient.primaryProvider)}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <p className="text-xs text-muted-foreground">
              {t("detail", "balanceOwed")}
            </p>
            <p
              className={`tabular text-2xl font-bold ${
                patient.balance > 0 ? "text-foreground" : "text-emerald-600"
              }`}
            >
              {formatKWD(patient.balance, lang)}
            </p>
            <Button size="sm">
              <Calendar className="h-4 w-4" />
              {t("detail", "schedule")}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                {t("detail", "demographics")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <Row icon={Phone} label={t("detail", "phone")} value={patient.phone} mono />
              <Row icon={Mail} label={t("detail", "email")} value={patient.email} />
              <Row icon={MapPin} label={t("detail", "address")} value={loc(patient.address)} />
              <Row icon={Shield} label={t("detail", "insurance")} value={patient.insurance} />
              <Row icon={FileText} label={t("detail", "memberId")} value={patient.memberId} mono />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                {t("detail", "allergies")}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {patient.allergies.map((a) => (
                <Badge key={a.en} variant="warning">
                  {loc(a)}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right column — tabs */}
        <div className="lg:col-span-2">
          <Card>
            <div className="flex gap-1 overflow-x-auto border-b border-border px-2">
              {TABS.map((tb) => (
                <button
                  key={tb.key}
                  onClick={() => setTab(tb.key)}
                  className={`whitespace-nowrap border-b-2 px-3 py-3 text-sm font-medium transition-colors ${
                    tab === tb.key
                      ? "border-accent text-foreground"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tb.label}
                </button>
              ))}
            </div>
            <CardContent className="p-5">
              {tab === "overview" && (
                <div className="space-y-6">
                  <section>
                    <h3 className="mb-3 text-sm font-semibold text-foreground">
                      {t("detail", "activeDiagnoses")}
                    </h3>
                    <div className="space-y-2">
                      {patient.diagnoses.map((d) => (
                        <div
                          key={d.code}
                          className="flex items-center justify-between rounded-lg border border-border p-3"
                        >
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {loc(d.label)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {t("detail", "diagnosed")} {formatDate(d.date, lang)}
                            </p>
                          </div>
                          <Badge variant="default" className="font-mono">
                            {d.code}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </section>
                  <section>
                    <h3 className="mb-3 text-sm font-semibold text-foreground">
                      {t("detail", "currentMeds")}
                    </h3>
                    {patient.prescriptions.length ? (
                      <div className="space-y-2">
                        {patient.prescriptions.map((rx) => (
                          <div
                            key={rx.name}
                            className="flex items-center gap-3 rounded-lg border border-border p-3"
                          >
                            <Pill className="h-4 w-4 text-accent" />
                            <div>
                              <p className="text-sm font-medium text-foreground">
                                {rx.name} {rx.dose}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {loc(rx.frequency)} · {rx.refills}{" "}
                                {t("detail", "refillsLeft")}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        {t("detail", "noRx")}
                      </p>
                    )}
                  </section>
                </div>
              )}

              {tab === "visits" && (
                <div className="space-y-3">
                  {patient.visits.map((v) => (
                    <div key={v.date} className="rounded-lg border border-border p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-foreground">
                          {formatDate(v.date, lang)}
                        </p>
                        <ApptTypeBadge type={v.type} />
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {loc(v.reason)} · {loc(v.provider)}
                      </p>
                      <p className="mt-2 text-sm text-foreground">{loc(v.notes)}</p>
                    </div>
                  ))}
                </div>
              )}

              {tab === "prescriptions" && (
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead>{t("detail", "medication")}</TableHead>
                      <TableHead>{t("detail", "dose")}</TableHead>
                      <TableHead>{t("detail", "frequency")}</TableHead>
                      <TableHead className="text-end">{t("detail", "refills")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {patient.prescriptions.length ? (
                      patient.prescriptions.map((rx) => (
                        <TableRow key={rx.name}>
                          <TableCell className="font-medium">{rx.name}</TableCell>
                          <TableCell className="font-mono text-xs">{rx.dose}</TableCell>
                          <TableCell className="text-muted-foreground">
                            {loc(rx.frequency)}
                          </TableCell>
                          <TableCell className="text-end">{rx.refills}</TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow className="hover:bg-transparent">
                        <TableCell colSpan={4} className="py-6 text-center text-sm text-muted-foreground">
                          {t("detail", "noRx")}
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              )}

              {tab === "documents" && (
                <div className="space-y-2">
                  {patient.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between rounded-lg border border-border p-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                          <FileText className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {loc(doc.title)}
                          </p>
                          <p className="font-mono text-xs text-muted-foreground">
                            {doc.id} · {formatDate(doc.date, lang)}
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline">{t("docType", doc.type)}</Badge>
                    </div>
                  ))}
                </div>
              )}

              {tab === "billing" && (
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead>{t("detail", "invoice")}</TableHead>
                      <TableHead>{t("detail", "date")}</TableHead>
                      <TableHead>{t("detail", "claim")}</TableHead>
                      <TableHead className="text-end">{t("detail", "billing")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {patient.billing.map((b) => (
                      <TableRow key={b.invoice}>
                        <TableCell className="font-mono text-xs">{b.invoice}</TableCell>
                        <TableCell className="text-muted-foreground">
                          {formatDate(b.date, lang)}
                        </TableCell>
                        <TableCell>
                          <ClaimStatusBadge status={b.status} />
                        </TableCell>
                        <TableCell className="tabular text-end font-medium">
                          {formatKWD(b.amount, lang)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Row({
  icon: Icon,
  label,
  value,
  mono,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className={`break-words text-foreground ${mono ? "font-mono text-xs" : ""}`}>
          {value}
        </p>
      </div>
    </div>
  );
}

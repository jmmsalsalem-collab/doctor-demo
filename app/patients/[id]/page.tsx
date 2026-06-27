"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Shield,
  Calendar,
  AlertTriangle,
  Pill,
  FileText,
  Receipt,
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
import { getPatient, formatDate, formatCurrencyCents } from "@/lib/data";

const TABS = ["Overview", "Visits", "Prescriptions", "Documents", "Billing"] as const;
type Tab = (typeof TABS)[number];

export default function PatientDetailPage() {
  const params = useParams<{ id: string }>();
  const patient = getPatient(params.id);
  const [tab, setTab] = useState<Tab>("Overview");

  if (!patient) return notFound();

  const initials = `${patient.firstName[0]}${patient.lastName[0]}`;

  return (
    <div className="space-y-6">
      <Link
        href="/patients"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to patients
      </Link>

      {/* Header */}
      <Card>
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-xl font-semibold text-primary-foreground">
              {initials}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-foreground">
                  {patient.firstName} {patient.lastName}
                </h1>
                <Badge variant={patient.status === "Active" ? "success" : "outline"}>
                  {patient.status}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {patient.id} · {patient.gender} · {patient.age} years ·{" "}
                {formatDate(patient.dob)}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <Stethoscope className="h-3.5 w-3.5 text-accent" />
                {patient.primaryProvider}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <p className="text-xs text-muted-foreground">Balance owed</p>
            <p
              className={`text-2xl font-bold ${
                patient.balance > 0 ? "text-foreground" : "text-emerald-600"
              }`}
            >
              {formatCurrencyCents(patient.balance)}
            </p>
            <Button size="sm">
              <Calendar className="h-4 w-4" />
              Schedule visit
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left: demographics + allergies */}
        <div className="space-y-6 lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Demographics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <Row icon={Phone} label="Phone" value={patient.phone} />
              <Row icon={Mail} label="Email" value={patient.email} />
              <Row icon={MapPin} label="Address" value={patient.address} />
              <Row icon={Shield} label="Insurance" value={patient.insurance} />
              <Row icon={FileText} label="Member ID" value={patient.memberId} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                Allergies
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {patient.allergies.map((a) => (
                <Badge key={a} variant="warning">
                  {a}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right: tabbed content */}
        <div className="lg:col-span-2">
          <Card>
            <div className="flex gap-1 overflow-x-auto border-b border-border px-2">
              {TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`whitespace-nowrap border-b-2 px-3 py-3 text-sm font-medium transition-colors ${
                    tab === t
                      ? "border-accent text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <CardContent className="p-5">
              {tab === "Overview" && (
                <div className="space-y-6">
                  <section>
                    <h3 className="mb-3 text-sm font-semibold text-foreground">
                      Active Diagnoses
                    </h3>
                    <div className="space-y-2">
                      {patient.diagnoses.map((d) => (
                        <div
                          key={d.code}
                          className="flex items-center justify-between rounded-lg border border-border p-3"
                        >
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {d.label}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Diagnosed {formatDate(d.date)}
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
                      Current Medications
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
                                {rx.frequency} · {rx.refills} refills left
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        No active prescriptions.
                      </p>
                    )}
                  </section>
                </div>
              )}

              {tab === "Visits" && (
                <div className="space-y-3">
                  {patient.visits.map((v) => (
                    <div
                      key={v.date}
                      className="rounded-lg border border-border p-4"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-foreground">
                          {formatDate(v.date)}
                        </p>
                        <ApptTypeBadge type={v.type} />
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {v.reason} · {v.provider}
                      </p>
                      <p className="mt-2 text-sm text-foreground">{v.notes}</p>
                    </div>
                  ))}
                </div>
              )}

              {tab === "Prescriptions" && (
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead>Medication</TableHead>
                      <TableHead>Dose</TableHead>
                      <TableHead>Frequency</TableHead>
                      <TableHead className="text-right">Refills</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {patient.prescriptions.length ? (
                      patient.prescriptions.map((rx) => (
                        <TableRow key={rx.name}>
                          <TableCell className="font-medium">{rx.name}</TableCell>
                          <TableCell>{rx.dose}</TableCell>
                          <TableCell className="text-muted-foreground">
                            {rx.frequency}
                          </TableCell>
                          <TableCell className="text-right">{rx.refills}</TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow className="hover:bg-transparent">
                        <TableCell colSpan={4} className="py-6 text-center text-sm text-muted-foreground">
                          No active prescriptions.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              )}

              {tab === "Documents" && (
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
                            {doc.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {doc.id} · {formatDate(doc.date)}
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline">{doc.type}</Badge>
                    </div>
                  ))}
                </div>
              )}

              {tab === "Billing" && (
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead>Invoice</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Claim</TableHead>
                      <TableHead className="text-right">Balance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {patient.billing.map((b) => (
                      <TableRow key={b.invoice}>
                        <TableCell className="font-mono text-xs">
                          {b.invoice}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {formatDate(b.date)}
                        </TableCell>
                        <TableCell>
                          <ClaimStatusBadge status={b.status} />
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          {formatCurrencyCents(b.amount)}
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
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="break-words text-foreground">{value}</p>
      </div>
    </div>
  );
}

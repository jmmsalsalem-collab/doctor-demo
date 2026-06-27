"use client";

import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";
import type { ApptStatus, ApptType, ClaimStatus } from "@/lib/data";

const APPT_STATUS: Record<ApptStatus, string> = {
  Confirmed: "bg-blue-50 text-blue-700 ring-blue-600/15",
  "Checked In": "bg-teal-50 text-teal-700 ring-teal-600/15",
  "No Show": "bg-red-50 text-red-700 ring-red-600/15",
  Completed: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
};

const CLAIM_STATUS: Record<ClaimStatus, string> = {
  Submitted: "bg-blue-50 text-blue-700 ring-blue-600/15",
  Approved: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  Denied: "bg-red-50 text-red-700 ring-red-600/15",
  Pending: "bg-amber-50 text-amber-700 ring-amber-600/15",
};

const APPT_TYPE: Record<ApptType, string> = {
  "New Patient": "bg-violet-50 text-violet-700 ring-violet-600/15",
  "Follow-up": "bg-slate-100 text-slate-600 ring-slate-500/15",
  Annual: "bg-cyan-50 text-cyan-700 ring-cyan-600/15",
  Urgent: "bg-orange-50 text-orange-700 ring-orange-600/15",
};

function Pill({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        className
      )}
    >
      {children}
    </span>
  );
}

export function ApptStatusBadge({ status }: { status: ApptStatus }) {
  const { t } = useLanguage();
  return <Pill className={APPT_STATUS[status]}>{t("apptStatus", status)}</Pill>;
}

export function ClaimStatusBadge({ status }: { status: ClaimStatus }) {
  const { t } = useLanguage();
  return <Pill className={CLAIM_STATUS[status]}>{t("claimStatus", status)}</Pill>;
}

export function ApptTypeBadge({ type }: { type: ApptType }) {
  const { t } = useLanguage();
  return <Pill className={APPT_TYPE[type]}>{t("apptType", type)}</Pill>;
}

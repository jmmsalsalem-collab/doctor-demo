import { cn } from "@/lib/utils";
import type { ApptStatus, ApptType, ClaimStatus } from "@/lib/data";

const APPT_STATUS: Record<ApptStatus, string> = {
  Confirmed: "bg-blue-50 text-blue-700 ring-blue-600/20",
  "Checked In": "bg-teal-50 text-teal-700 ring-teal-600/20",
  "No Show": "bg-red-50 text-red-700 ring-red-600/20",
  Completed: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
};

const CLAIM_STATUS: Record<ClaimStatus, string> = {
  Submitted: "bg-blue-50 text-blue-700 ring-blue-600/20",
  Approved: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Denied: "bg-red-50 text-red-700 ring-red-600/20",
  Pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
};

const APPT_TYPE: Record<ApptType, string> = {
  "New Patient": "bg-violet-50 text-violet-700 ring-violet-600/20",
  "Follow-up": "bg-slate-100 text-slate-700 ring-slate-600/20",
  Annual: "bg-cyan-50 text-cyan-700 ring-cyan-600/20",
  Urgent: "bg-orange-50 text-orange-700 ring-orange-600/20",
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
  return <Pill className={APPT_STATUS[status]}>{status}</Pill>;
}

export function ClaimStatusBadge({ status }: { status: ClaimStatus }) {
  return <Pill className={CLAIM_STATUS[status]}>{status}</Pill>;
}

export function ApptTypeBadge({ type }: { type: ApptType }) {
  return <Pill className={APPT_TYPE[type]}>{type}</Pill>;
}

"use client";

import {
  ResponsiveContainer,
  BarChart as RBarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const TEAL = "#0D9488";

const axisProps = {
  tick: { fill: "#94A3B8", fontSize: 12 },
  axisLine: false,
  tickLine: false,
} as const;

function MinimalTooltip({
  active,
  payload,
  label,
  formatter,
}: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
  formatter: (v: number) => string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-white px-3 py-2 text-xs shadow-md">
      <p className="font-medium text-foreground">{label}</p>
      <p className="text-muted-foreground">{formatter(payload[0].value)}</p>
    </div>
  );
}

export function ApptsBarChart({
  data,
  rtl,
}: {
  data: { label: string; value: number }[];
  rtl: boolean;
}) {
  return (
    <ResponsiveContainer width="100%" height={208}>
      <RBarChart data={data} margin={{ top: 8, right: 4, left: -24, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="#F1F5F9" />
        <XAxis dataKey="label" reversed={rtl} {...axisProps} />
        <YAxis {...axisProps} orientation={rtl ? "right" : "left"} />
        <Tooltip
          cursor={{ fill: "rgba(13,148,136,0.06)" }}
          content={<MinimalTooltip formatter={(v) => String(v)} />}
        />
        <Bar
          dataKey="value"
          fill={TEAL}
          radius={[4, 4, 0, 0]}
          maxBarSize={36}
          isAnimationActive={false}
        />
      </RBarChart>
    </ResponsiveContainer>
  );
}

export function RevenueAreaChart({
  data,
  rtl,
  formatter,
}: {
  data: { label: string; value: number }[];
  rtl: boolean;
  formatter: (v: number) => string;
}) {
  return (
    <ResponsiveContainer width="100%" height={224}>
      <AreaChart data={data} margin={{ top: 10, right: 8, left: -8, bottom: 0 }}>
        <defs>
          <linearGradient id="revArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={TEAL} stopOpacity={0.18} />
            <stop offset="100%" stopColor={TEAL} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#F1F5F9" />
        <XAxis dataKey="label" reversed={rtl} {...axisProps} />
        <YAxis
          {...axisProps}
          orientation={rtl ? "right" : "left"}
          tickFormatter={(v) => `${Math.round(v / 1000)}k`}
        />
        <Tooltip content={<MinimalTooltip formatter={formatter} />} />
        <Area
          type="monotone"
          dataKey="value"
          stroke={TEAL}
          strokeWidth={2}
          fill="url(#revArea)"
          dot={false}
          activeDot={{ r: 4, fill: TEAL }}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

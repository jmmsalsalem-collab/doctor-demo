"use client";

import { formatCurrency } from "@/lib/data";

export function BarChart({
  data,
  color = "hsl(var(--primary))",
}: {
  data: { label: string; value: number }[];
  color?: string;
}) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="flex h-48 gap-3">
      {data.map((d) => (
        <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex w-full flex-1 items-end">
            <div
              className="group relative w-full rounded-t-md transition-all hover:opacity-90"
              style={{
                height: `${Math.max((d.value / max) * 100, 4)}%`,
                backgroundColor: color,
              }}
            >
              <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-foreground px-1.5 py-0.5 text-[10px] font-medium text-background opacity-0 transition-opacity group-hover:opacity-100">
                {d.value}
              </span>
            </div>
          </div>
          <span className="text-xs text-muted-foreground">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export function RevenueChart({
  data,
}: {
  data: { month: string; value: number }[];
}) {
  const max = Math.max(...data.map((d) => d.value));
  const min = Math.min(...data.map((d) => d.value));
  const w = 720;
  const h = 200;
  const padX = 8;
  const padY = 20;
  const stepX = (w - padX * 2) / (data.length - 1);

  const y = (v: number) =>
    h - padY - ((v - min) / (max - min || 1)) * (h - padY * 2);

  const points = data.map((d, i) => [padX + i * stepX, y(d.value)] as const);
  const line = points.map(([x, yy]) => `${x},${yy}`).join(" ");
  const area = `${padX},${h - padY} ${line} ${padX + (data.length - 1) * stepX},${
    h - padY
  }`;

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-52 w-full"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.25" />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={area} fill="url(#revFill)" />
        <polyline
          points={line}
          fill="none"
          stroke="hsl(var(--accent))"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {points.map(([x, yy], i) => (
          <circle
            key={i}
            cx={x}
            cy={yy}
            r="3"
            fill="hsl(var(--background))"
            stroke="hsl(var(--accent))"
            strokeWidth="2"
          />
        ))}
      </svg>
      <div className="mt-1 flex justify-between px-1">
        {data.map((d) => (
          <span
            key={d.month}
            className="flex-1 text-center text-[10px] text-muted-foreground"
          >
            {d.month}
          </span>
        ))}
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">
        Peak: {formatCurrency(max)} · 12-month trend
      </p>
    </div>
  );
}

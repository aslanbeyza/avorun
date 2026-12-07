"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { TooltipContentProps } from "recharts";
import type { NameType, ValueType } from "recharts/types/component/DefaultTooltipContent";
import { Card, Skeleton } from "@/components/ui/primitives";
import { formatCompact, formatNumber, formatPercent } from "@/lib/format";
import type { DailyUsage } from "@/lib/types";
import { cn } from "@/lib/cn";

// Validated with the dataviz palette checker (CVD ΔE 33.8, contrast ≥ 3:1 on white)
const COLORS = { success: "#2300F4", failed: "#D92D20" } as const;

/**
 * Failures are ~1–5% of traffic, so they're unreadable on the shared scale.
 * Instead of a second y-axis (misleading), they get their own small chart with its own scale.
 */
function FailedChart({ data }: { data: DailyUsage[] }) {
  return (
    <div className="mt-6 border-t border-line pt-5">
      <p className="mb-2 text-sm font-medium text-ink">Failed requests <span className="font-normal text-subtle">(own scale)</span></p>
      <div className="h-28" role="img" aria-label={`Failed requests per day: ${data.map((d) => `${dayLabel(d.date)} ${d.failed}`).join(", ")}.`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 4, left: -8, bottom: 0 }} barCategoryGap="28%">
            <CartesianGrid vertical={false} stroke="#E6E6EF" />
            <XAxis dataKey="date" tickFormatter={dayLabel} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#5B5B6E" }} />
            <YAxis tickFormatter={formatCompact} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#5B5B6E" }} width={48} allowDecimals={false} />
            <Tooltip content={ChartTooltip} cursor={{ fill: "rgb(217 45 32 / 0.06)" }} />
            <Bar isAnimationActive={false} dataKey="failed" name="Failed" fill={COLORS.failed} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

const dayLabel = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { weekday: "short", day: "numeric", timeZone: "UTC" });

function ChartTooltip({ active, payload, label }: TooltipContentProps<ValueType, NameType>) {
  if (!active || !payload?.length) return null;
  const row = payload[0].payload as DailyUsage;
  const total = row.success + row.failed;
  return (
    <div className="rounded-lg border border-line bg-white px-3 py-2.5 text-xs shadow-[var(--shadow-pop)]">
      <p className="mb-1.5 font-semibold text-ink">{dayLabel(String(label))}</p>
      <p className="flex items-center gap-2 text-ink-soft">
        <span className="size-2 rounded-sm" style={{ background: COLORS.success }} /> Successful
        <span className="ml-auto pl-4 font-medium tabular-nums text-ink">{formatNumber(row.success)}</span>
      </p>
      <p className="mt-1 flex items-center gap-2 text-ink-soft">
        <span className="size-2 rounded-sm" style={{ background: COLORS.failed }} /> Failed
        <span className="ml-auto pl-4 font-medium tabular-nums text-ink">
          {formatNumber(row.failed)} <span className="text-subtle">({formatPercent(row.failed, total)})</span>
        </span>
      </p>
    </div>
  );
}

export function UsageChart({ data, loading }: { data?: DailyUsage[]; loading?: boolean }) {
  const [view, setView] = useState<"chart" | "table">("chart");

  return (
    <Card className="p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-ink">API requests · last 7 days</h2>
          <p className="mt-0.5 text-sm text-muted">Successful vs. failed requests per day</p>
        </div>
        <div role="group" aria-label="Display as" className="inline-flex rounded-lg border border-line p-0.5 text-sm">
          {(["chart", "table"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={cn(
                "rounded-md px-3 py-1 font-medium capitalize transition-colors",
                view === v ? "bg-surface text-ink" : "text-muted hover:text-ink",
              )}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {loading || !data ? (
        <Skeleton className="h-72 w-full" />
      ) : view === "chart" ? (
        <>
          <ul className="mb-3 flex gap-4 text-xs text-ink-soft" aria-label="Legend">
            <li className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm" style={{ background: COLORS.success }} aria-hidden />Successful</li>
            <li className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm" style={{ background: COLORS.failed }} aria-hidden />Failed</li>
          </ul>
        <div className="h-64" role="img" aria-label={`Stacked bar chart of requests per day for the last 7 days. ${data
          .map((d) => `${dayLabel(d.date)}: ${d.success} successful, ${d.failed} failed`)
          .join("; ")}.`}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 4, right: 4, left: -8, bottom: 0 }} barCategoryGap="28%">
              <CartesianGrid vertical={false} stroke="#E6E6EF" />
              <XAxis
                dataKey="date"
                tickFormatter={dayLabel}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: "#5B5B6E" }}
                dy={6}
              />
              <YAxis
                tickFormatter={formatCompact}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: "#5B5B6E" }}
                width={48}
              />
              <Tooltip content={ChartTooltip} cursor={{ fill: "rgb(35 0 244 / 0.05)" }} />
              {/* 2px white stroke = the surface gap between stacked segments */}
              <Bar isAnimationActive={false} dataKey="success" name="Successful" stackId="req" fill={COLORS.success} stroke="#fff" strokeWidth={2} />
              <Bar isAnimationActive={false} dataKey="failed" name="Failed" stackId="req" fill={COLORS.failed} stroke="#fff" strokeWidth={2} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
          <FailedChart data={data} />
        </>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <caption className="sr-only">Requests per day, last 7 days</caption>
            <thead>
              <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-subtle">
                <th scope="col" className="py-2 font-medium">Day</th>
                <th scope="col" className="py-2 text-right font-medium">Successful</th>
                <th scope="col" className="py-2 text-right font-medium">Failed</th>
                <th scope="col" className="py-2 text-right font-medium">Error rate</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {data.map((d) => (
                <tr key={d.date} className="border-b border-line last:border-0">
                  <th scope="row" className="py-2.5 text-left font-medium text-ink">{dayLabel(d.date)}</th>
                  <td className="py-2.5 text-right text-ink-soft">{formatNumber(d.success)}</td>
                  <td className="py-2.5 text-right text-ink-soft">{formatNumber(d.failed)}</td>
                  <td className="py-2.5 text-right text-ink-soft">{formatPercent(d.failed, d.success + d.failed)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

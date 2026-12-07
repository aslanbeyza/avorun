import { Activity, CheckCircle2, Timer, XCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Card, Skeleton } from "@/components/ui/primitives";
import { formatNumber, formatPercent } from "@/lib/format";
import type { UsageStats } from "@/lib/types";

interface Stat {
  label: string;
  value: string;
  hint: string;
  icon: LucideIcon;
  tone: string;
}

export function StatCards({ stats, loading }: { stats?: UsageStats; loading?: boolean }) {
  const items: Stat[] = stats
    ? [
        { label: "Total Requests", value: formatNumber(stats.totalRequests), hint: "Last 7 days", icon: Activity, tone: "text-brand-500 bg-brand-50" },
        {
          label: "Successful Requests",
          value: formatNumber(stats.successfulRequests),
          hint: `${formatPercent(stats.successfulRequests, stats.totalRequests)} success rate`,
          icon: CheckCircle2,
          tone: "text-success bg-success-soft",
        },
        {
          label: "Failed Requests",
          value: formatNumber(stats.failedRequests),
          hint: `${formatPercent(stats.failedRequests, stats.totalRequests)} error rate`,
          icon: XCircle,
          tone: "text-danger bg-danger-soft",
        },
        {
          label: "Average Response Time",
          value: `${stats.avgResponseTimeMs} ms`,
          hint: "Across recent requests",
          icon: Timer,
          tone: "text-ink-soft bg-surface",
        },
      ]
    : [];

  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4" aria-busy={loading || undefined}>
      {loading || !stats
        ? Array.from({ length: 4 }).map((_, i) => (
            <li key={i}>
              <Card className="p-4 sm:p-5">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="mt-4 h-8 w-24" />
                <Skeleton className="mt-3 h-3 w-20" />
              </Card>
            </li>
          ))
        : items.map(({ label, value, hint, icon: Icon, tone }) => (
            <li key={label}>
              <Card className="p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-muted sm:text-sm">{label}</p>
                  <span className={`grid size-8 place-items-center rounded-lg ${tone}`}>
                    <Icon className="size-4" aria-hidden />
                  </span>
                </div>
                <p className="mt-3 text-xl sm:text-[1.75rem] font-semibold tabular-nums tracking-tight text-ink">{value}</p>
                <p className="mt-1 text-xs text-subtle">{hint}</p>
              </Card>
            </li>
          ))}
    </ul>
  );
}

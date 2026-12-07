"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search, SearchX } from "lucide-react";
import { Badge, Card, EmptyState, Input, Select, Skeleton } from "@/components/ui/primitives";
import { Button } from "@/components/ui/button";
import { getNetwork } from "@/lib/networks";
import { formatDateTime } from "@/lib/format";
import type { RpcRequestLog, RpcStatusCode } from "@/lib/types";
import { STATUS_INFO } from "./status";
import { cn } from "@/lib/cn";

type StatusFilter = "all" | "success" | "error" | `${RpcStatusCode}`;
const PAGE_SIZE = 10;

export interface RequestFilters {
  status: StatusFilter;
  method: string;
  query: string;
}

/** Pure filter function — kept outside the component so it's unit-testable. */
export function filterRequests(rows: RpcRequestLog[], f: RequestFilters): RpcRequestLog[] {
  const q = f.query.trim().toLowerCase();
  return rows.filter((r) => {
    if (f.status === "success" && r.status !== 200) return false;
    if (f.status === "error" && r.status === 200) return false;
    if (!["all", "success", "error"].includes(f.status) && String(r.status) !== f.status) return false;
    if (f.method !== "all" && r.method !== f.method) return false;
    if (q && !r.method.toLowerCase().includes(q) && !String(r.status).includes(q)) return false;
    return true;
  });
}

const INITIAL: RequestFilters = { status: "all", method: "all", query: "" };

export function RequestsTable({ rows, loading }: { rows?: RpcRequestLog[]; loading?: boolean }) {
  const [filters, setFilters] = useState<RequestFilters>(INITIAL);
  const [page, setPage] = useState(0);

  const methods = useMemo(() => [...new Set((rows ?? []).map((r) => r.method))].sort(), [rows]);
  const filtered = useMemo(() => filterRequests(rows ?? [], filters), [rows, filters]);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages - 1);
  const visible = filtered.slice(current * PAGE_SIZE, current * PAGE_SIZE + PAGE_SIZE);
  const isFiltered = filters.status !== "all" || filters.method !== "all" || filters.query !== "";

  function update(patch: Partial<RequestFilters>) {
    setFilters((f) => ({ ...f, ...patch }));
    setPage(0);
  }

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-line p-5 sm:p-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-base font-semibold text-ink">Recent requests</h2>
          <p className="mt-0.5 text-sm text-muted" aria-live="polite">
            {loading || !rows ? "Loading…" : `${filtered.length} of ${rows.length} requests`}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <div className="relative col-span-2 sm:w-52">
            <label htmlFor="req-search" className="sr-only">Search requests</label>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle" aria-hidden />
            <Input
              id="req-search"
              type="search"
              placeholder="Search method or code"
              value={filters.query}
              onChange={(e) => update({ query: e.target.value })}
              className="h-9 pl-9"
            />
          </div>
          <div>
            <label htmlFor="req-status" className="sr-only">Filter by status</label>
            <Select id="req-status" value={filters.status} onChange={(e) => update({ status: e.target.value as StatusFilter })} className="h-9 sm:w-44">
              <option value="all">All statuses</option>
              <option value="success">Successful (2xx)</option>
              <option value="error">Failed (4xx/5xx)</option>
              <option value="401">401 Unauthorized</option>
              <option value="429">429 Too Many Requests</option>
              <option value="500">500 Server Error</option>
            </Select>
          </div>
          <div>
            <label htmlFor="req-method" className="sr-only">Filter by method</label>
            <Select id="req-method" value={filters.method} onChange={(e) => update({ method: e.target.value })} className="h-9 sm:w-52">
              <option value="all">All methods</option>
              {methods.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </Select>
          </div>
        </div>
      </div>

      {loading || !rows ? (
        <div className="space-y-3 p-6" aria-busy="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-6 w-full" />
          ))}
        </div>
      ) : rows.length === 0 ? (
        <EmptyState title="No requests yet" description="Requests made with this project's keys will appear here." />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<SearchX className="size-5" />}
          title="No requests match your filters"
          description="Try a different status or method."
          action={
            <Button variant="secondary" size="sm" onClick={() => update(INITIAL)}>
              Clear filters
            </Button>
          }
        />
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-sm">
              <caption className="sr-only">Recent RPC requests{isFiltered ? " (filtered)" : ""}</caption>
              <thead>
                <tr className="border-b border-line bg-surface text-left text-xs uppercase tracking-wide text-subtle">
                  <th scope="col" className="px-6 py-3 font-medium">Timestamp</th>
                  <th scope="col" className="px-3 py-3 font-medium">Network</th>
                  <th scope="col" className="px-3 py-3 font-medium">Method</th>
                  <th scope="col" className="px-3 py-3 font-medium">Status</th>
                  <th scope="col" className="px-6 py-3 text-right font-medium">Response time</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((r) => {
                  const info = STATUS_INFO[r.status];
                  return (
                    <tr key={r.id} className="border-b border-line last:border-0 hover:bg-surface/60">
                      <td className="whitespace-nowrap px-6 py-3 tabular-nums text-ink-soft">
                        <time dateTime={r.timestamp}>{formatDateTime(r.timestamp)}</time>
                      </td>
                      <td className="px-3 py-3">
                        <span className="inline-flex items-center gap-1.5 text-ink-soft">
                          <span className="size-1.5 rounded-full" style={{ background: getNetwork(r.network).color }} aria-hidden />
                          {getNetwork(r.network).name}
                        </span>
                      </td>
                      <td className="px-3 py-3 font-mono text-[13px] text-ink">{r.method}</td>
                      <td className="px-3 py-3">
                        <Badge tone={info.tone} title={info.description}>
                          {info.label}
                        </Badge>
                      </td>
                      <td
                        className={cn(
                          "whitespace-nowrap px-6 py-3 text-right tabular-nums",
                          r.responseTimeMs > 400 ? "font-medium text-warning" : "text-ink-soft",
                        )}
                      >
                        {r.responseTimeMs} ms
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {pages > 1 && (
            <nav aria-label="Pagination" className="flex items-center justify-between border-t border-line px-6 py-3 text-sm text-muted">
              <span>
                Page {current + 1} of {pages}
              </span>
              <div className="flex gap-1">
                <Button variant="secondary" size="sm" onClick={() => setPage(current - 1)} disabled={current === 0} aria-label="Previous page">
                  <ChevronLeft className="size-4" />
                </Button>
                <Button variant="secondary" size="sm" onClick={() => setPage(current + 1)} disabled={current >= pages - 1} aria-label="Next page">
                  <ChevronRight className="size-4" />
                </Button>
              </div>
            </nav>
          )}
        </>
      )}
    </Card>
  );
}

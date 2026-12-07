"use client";

import { useState } from "react";
import { BarChart3, FlaskConical, RotateCw } from "lucide-react";
import { PageHeader } from "@/components/dashboard/dashboard-shell";
import { NetworkBadge } from "@/components/dashboard/network-badge";
import { ApiErrorState } from "@/components/analytics/api-error-state";
import { RequestsTable } from "@/components/analytics/requests-table";
import { StatCards } from "@/components/analytics/stat-cards";
import { UsageChart } from "@/components/analytics/usage-chart";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, EmptyState, Select } from "@/components/ui/primitives";
import { useActiveProject } from "@/hooks/use-projects";
import { useProjectAnalytics } from "@/hooks/use-analytics";
import type { SimulatedResponse } from "@/lib/mock-api";

export default function AnalyticsPage() {
  const { project, isPending: projectsPending } = useActiveProject();
  // Demo control: lets reviewers trigger the 401 / 429 / 500 handling on demand
  const [simulate, setSimulate] = useState<SimulatedResponse>(200);
  const analytics = useProjectAnalytics(project?.id, simulate);

  if (!projectsPending && !project) {
    return (
      <Card>
        <EmptyState
          icon={<BarChart3 className="size-5" />}
          title="No project selected"
          description="Create a project to see its RPC usage."
          action={<ButtonLink href="/dashboard/projects">Go to projects</ButtonLink>}
        />
      </Card>
    );
  }

  const loading = projectsPending || analytics.isPending;

  return (
    <>
      <PageHeader
        title="RPC Usage & Analytics"
        description={
          project ? (
            <span className="inline-flex flex-wrap items-center gap-2">
              Usage for <strong className="font-semibold text-ink">{project.name}</strong>
              <NetworkBadge network={project.network} />
            </span>
          ) : (
            "Loading project…"
          )
        }
        actions={
          <>
            <div className="flex items-center gap-2 rounded-lg border border-dashed border-line-strong bg-white py-1 pl-3 pr-1">
              <FlaskConical className="size-4 text-subtle" aria-hidden />
              <label htmlFor="simulate" className="whitespace-nowrap text-xs font-medium text-muted">
                Simulate API
              </label>
              <Select
                id="simulate"
                value={simulate}
                onChange={(e) => setSimulate(Number(e.target.value) as SimulatedResponse)}
                className="h-8 w-auto border-0 bg-surface text-xs"
              >
                <option value={200}>200 OK</option>
                <option value={401}>401 Unauthorized</option>
                <option value={429}>429 Too Many Requests</option>
                <option value={500}>500 Server Error</option>
              </Select>
            </div>
            <Button
              variant="secondary"
              onClick={() => analytics.refetch()}
              disabled={!project || analytics.isFetching}
              aria-label="Refresh analytics"
            >
              <RotateCw className={analytics.isFetching ? "size-4 animate-spin" : "size-4"} aria-hidden />
              <span className="hidden sm:inline">Refresh</span>
            </Button>
          </>
        }
      />

      {analytics.isError ? (
        <ApiErrorState
          key={`${simulate}-${analytics.errorUpdatedAt}`}
          error={analytics.error}
          onRetry={() => analytics.refetch()}
          retrying={analytics.isFetching}
        />
      ) : (
        <div className="space-y-6">
          <StatCards stats={analytics.data?.stats} loading={loading} />
          <UsageChart data={analytics.data?.daily} loading={loading} />
          <RequestsTable key={project?.id} rows={analytics.data?.requests} loading={loading} />
        </div>
      )}
    </>
  );
}

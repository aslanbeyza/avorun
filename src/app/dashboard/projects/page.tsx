"use client";

import { useState } from "react";
import { FolderKanban, Plus, RotateCw } from "lucide-react";
import { PageHeader } from "@/components/dashboard/dashboard-shell";
import { CreateProjectDialog } from "@/components/dashboard/create-project-dialog";
import { NetworkBadge } from "@/components/dashboard/network-badge";
import { ProjectDetails } from "@/components/dashboard/project-details";
import { Button } from "@/components/ui/button";
import { Card, EmptyState, Skeleton } from "@/components/ui/primitives";
import { useActiveProject } from "@/hooks/use-projects";
import { formatRelative } from "@/lib/format";
import { cn } from "@/lib/cn";

export default function ProjectsPage() {
  const { project: active, projects, isPending, isError, error, refetch, setActiveId } = useActiveProject();
  const [creating, setCreating] = useState(false);

  return (
    <>
      <PageHeader
        title="Projects"
        description="Each project has its own network, API keys and usage analytics."
        actions={
          <Button onClick={() => setCreating(true)}>
            <Plus className="size-4" aria-hidden /> New project
          </Button>
        }
      />

      {isPending ? (
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <Card className="space-y-2 p-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </Card>
          <Skeleton className="h-72 w-full rounded-xl" />
        </div>
      ) : isError ? (
        <Card>
          <EmptyState
            title="Couldn't load projects"
            description={error.message}
            action={
              <Button variant="secondary" onClick={() => refetch()}>
                <RotateCw className="size-4" aria-hidden /> Try again
              </Button>
            }
          />
        </Card>
      ) : projects.length === 0 ? (
        <Card>
          <EmptyState
            icon={<FolderKanban className="size-5" />}
            title="No projects yet"
            description="Create your first project to get an RPC endpoint and API keys."
            action={
              <Button onClick={() => setCreating(true)}>
                <Plus className="size-4" aria-hidden /> Create project
              </Button>
            }
          />
        </Card>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[320px_1fr]">
          <Card className="p-2">
            <h2 className="sr-only">All projects</h2>
            <ul role="listbox" aria-label="Projects" className="space-y-1">
              {projects.map((p) => {
                const selected = p.id === active?.id;
                return (
                  <li key={p.id} role="option" aria-selected={selected}>
                    <button
                      type="button"
                      onClick={() => setActiveId(p.id)}
                      className={cn(
                        "w-full rounded-lg border px-4 py-3 text-left transition-colors",
                        selected ? "border-brand-200 bg-brand-50" : "border-transparent hover:bg-surface",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={cn("truncate text-sm font-semibold", selected ? "text-brand-700" : "text-ink")}>
                          {p.name}
                        </span>
                        <NetworkBadge network={p.network} />
                      </div>
                      <p className="mt-1 text-xs text-subtle">Created {formatRelative(p.createdAt)}</p>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Card>
          {active && <ProjectDetails project={active} />}
        </div>
      )}

      <CreateProjectDialog open={creating} onClose={() => setCreating(false)} />
    </>
  );
}

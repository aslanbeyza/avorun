"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { PageHeader } from "@/components/dashboard/dashboard-shell";
import { CreateProjectDialog } from "@/components/dashboard/create-project-dialog";
import { ProjectDetails } from "@/components/dashboard/project-details";
import { Button } from "@/components/ui/button";
import { Card, EmptyState, Skeleton } from "@/components/ui/primitives";
import { useActiveProject } from "@/hooks/use-projects";
import { useApiKeys } from "@/hooks/use-api-keys";
import { cn } from "@/lib/cn";

export default function OverviewPage() {
  const { project, projects, isPending } = useActiveProject();
  const keys = useApiKeys(project?.id);
  const [creating, setCreating] = useState(false);

  const steps = [
    { label: "Create a project", done: projects.length > 0, href: "/dashboard/projects" },
    { label: "Generate an API key", done: Boolean(keys.data?.some((k) => k.status === "active")), href: "/dashboard/api-keys" },
    { label: "Send your first request & check analytics", done: false, href: "/dashboard/analytics" },
  ];

  return (
    <>
      <PageHeader
        title="Welcome back"
        description="Here's the project you're working in. Switch projects any time from the top bar."
        actions={
          <Button variant="secondary" onClick={() => setCreating(true)}>
            <Plus className="size-4" aria-hidden /> New project
          </Button>
        }
      />

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_300px]">
        {isPending ? (
          <Skeleton className="h-72 w-full rounded-xl" />
        ) : project ? (
          <ProjectDetails project={project} />
        ) : (
          <Card>
            <EmptyState
              title="No projects yet"
              description="Create a project to get started."
              action={<Button onClick={() => setCreating(true)}>Create project</Button>}
            />
          </Card>
        )}

        <Card className="p-5">
          <h2 className="text-sm font-semibold text-ink">Getting started</h2>
          <ol className="mt-4 space-y-3">
            {steps.map((s, i) => (
              <li key={s.label}>
                <Link href={s.href} className="group flex items-center gap-3 text-sm">
                  <span
                    className={cn(
                      "grid size-6 shrink-0 place-items-center rounded-full border text-xs font-semibold",
                      s.done ? "border-success bg-success text-white" : "border-line-strong text-muted",
                    )}
                  >
                    {s.done ? <Check className="size-3.5" aria-label="Done" /> : i + 1}
                  </span>
                  <span className={cn("group-hover:text-brand-500", s.done ? "text-muted line-through" : "text-ink")}>
                    {s.label}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <CreateProjectDialog open={creating} onClose={() => setCreating(false)} />
    </>
  );
}

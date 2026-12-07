"use client";

import { ChevronsUpDown } from "lucide-react";
import { useActiveProject } from "@/hooks/use-projects";
import { Skeleton } from "@/components/ui/primitives";
import { getNetwork } from "@/lib/networks";

/**
 * Global project selector in the top bar. Every dashboard page (keys, analytics…) reads the same
 * active project, so switching here re-scopes the whole dashboard.
 * A native <select> keeps it keyboard/screen-reader friendly with zero extra code.
 */
export function ProjectSwitcher() {
  const { project, projects, isPending, setActiveId } = useActiveProject();

  if (isPending) return <Skeleton className="h-9 w-48" />;
  if (!project) return <span className="text-sm text-muted">No projects yet</span>;

  return (
    <div className="relative">
      <label htmlFor="project-switcher" className="sr-only">
        Active project
      </label>
      <span
        className="pointer-events-none absolute left-3 top-1/2 size-2 -translate-y-1/2 rounded-full"
        style={{ background: getNetwork(project.network).color }}
        aria-hidden
      />
      <select
        id="project-switcher"
        value={project.id}
        onChange={(e) => setActiveId(e.target.value)}
        className="h-9 max-w-[14rem] appearance-none truncate rounded-lg border border-line bg-white pl-7 pr-9 text-sm font-medium text-ink hover:border-line-strong focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 sm:max-w-xs"
      >
        {projects.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name} · {getNetwork(p.network).name}
          </option>
        ))}
      </select>
      <ChevronsUpDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-subtle" aria-hidden />
    </div>
  );
}

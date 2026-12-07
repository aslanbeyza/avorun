"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createProject, listProjects } from "@/lib/mock-api";
import type { NetworkId, Project } from "@/lib/types";
import { useAppStore } from "@/store/app-store";

export const projectKeys = {
  all: ["projects"] as const,
};

export function useProjects() {
  return useQuery({ queryKey: projectKeys.all, queryFn: listProjects });
}

/**
 * The project the dashboard is scoped to. Falls back to the first project when the stored
 * id is missing or no longer exists, so every page always has a valid selection.
 */
export function useActiveProject() {
  const query = useProjects();
  const activeId = useAppStore((s) => s.activeProjectId);
  const setActiveId = useAppStore((s) => s.setActiveProjectId);
  const projects = query.data ?? [];
  const project: Project | undefined = projects.find((p) => p.id === activeId) ?? projects[0];
  return { ...query, project, projects, setActiveId };
}

export function useCreateProject() {
  const qc = useQueryClient();
  const setActiveId = useAppStore((s) => s.setActiveProjectId);
  return useMutation({
    mutationFn: (input: { name: string; network: NetworkId }) => createProject(input),
    onSuccess: (project) => {
      qc.setQueryData<Project[]>(projectKeys.all, (old = []) => [project, ...old]);
      setActiveId(project.id);
    },
  });
}

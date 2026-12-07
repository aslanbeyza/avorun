"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getProjectAnalytics, type SimulatedResponse } from "@/lib/mock-api";

export function useProjectAnalytics(projectId: string | undefined, simulate: SimulatedResponse) {
  return useQuery({
    queryKey: ["analytics", projectId, simulate],
    queryFn: () => getProjectAnalytics(projectId!, simulate),
    enabled: Boolean(projectId),
    // Keep the previous project's numbers on screen while the next one loads (no layout jump)
    placeholderData: (prev, prevQuery) => (prevQuery?.queryKey[1] === projectId ? keepPreviousData(prev) : undefined),
  });
}

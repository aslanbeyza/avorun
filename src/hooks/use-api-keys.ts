"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKey, listApiKeys, revokeApiKey } from "@/lib/mock-api";
import type { ApiKey } from "@/lib/types";

export const apiKeyKeys = {
  byProject: (projectId: string) => ["api-keys", projectId] as const,
};

export function useApiKeys(projectId: string | undefined) {
  return useQuery({
    queryKey: apiKeyKeys.byProject(projectId ?? "none"),
    queryFn: () => listApiKeys(projectId!),
    enabled: Boolean(projectId),
  });
}

export function useCreateApiKey(projectId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (name: string) => createApiKey(projectId, name),
    onSuccess: ({ key }) => {
      qc.setQueryData<ApiKey[]>(apiKeyKeys.byProject(projectId), (old = []) => [key, ...old]);
    },
  });
}

export function useRevokeApiKey(projectId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (keyId: string) => revokeApiKey(keyId),
    onSuccess: (updated) => {
      qc.setQueryData<ApiKey[]>(apiKeyKeys.byProject(projectId), (old = []) =>
        old.map((k) => (k.id === updated.id ? updated : k)),
      );
    },
  });
}

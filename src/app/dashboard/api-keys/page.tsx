"use client";

import { useState } from "react";
import Link from "next/link";
import { KeyRound, Plus, RotateCw } from "lucide-react";
import { PageHeader } from "@/components/dashboard/dashboard-shell";
import { CreateKeyDialog } from "@/components/dashboard/create-key-dialog";
import { RevokeKeyDialog } from "@/components/dashboard/revoke-key-dialog";
import { NetworkBadge } from "@/components/dashboard/network-badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Badge, Card, EmptyState, Skeleton } from "@/components/ui/primitives";
import { useActiveProject } from "@/hooks/use-projects";
import { useApiKeys } from "@/hooks/use-api-keys";
import { maskKey } from "@/lib/api-key";
import { formatDate } from "@/lib/format";
import type { ApiKey } from "@/lib/types";
import { cn } from "@/lib/cn";

export default function ApiKeysPage() {
  const { project, isPending: projectsPending } = useActiveProject();
  const keys = useApiKeys(project?.id);
  const [creating, setCreating] = useState(false);
  const [revoking, setRevoking] = useState<ApiKey | null>(null);

  if (!projectsPending && !project) {
    return (
      <Card>
        <EmptyState
          icon={<KeyRound className="size-5" />}
          title="Create a project first"
          description="API keys belong to a project."
          action={<ButtonLink href="/dashboard/projects">Go to projects</ButtonLink>}
        />
      </Card>
    );
  }

  const activeCount = keys.data?.filter((k) => k.status === "active").length ?? 0;

  return (
    <>
      <PageHeader
        title="API Keys"
        description={
          project ? (
            <span className="inline-flex flex-wrap items-center gap-2">
              Keys for <strong className="font-semibold text-ink">{project.name}</strong>
              <NetworkBadge network={project.network} />
            </span>
          ) : (
            "Loading project…"
          )
        }
        actions={
          <Button onClick={() => setCreating(true)} disabled={!project}>
            <Plus className="size-4" aria-hidden /> Create API key
          </Button>
        }
      />

      <Card className="overflow-hidden">
        <div className="hidden grid-cols-[1.2fr_1.6fr_0.8fr_0.9fr_auto] gap-4 border-b border-line bg-surface px-5 py-3 text-xs font-medium uppercase tracking-wide text-subtle md:grid">
          <span>Name</span>
          <span>Key</span>
          <span>Status</span>
          <span>Created</span>
          <span className="w-20 text-right">
            <span className="sr-only">Actions</span>
          </span>
        </div>

        {projectsPending || keys.isPending ? (
          <ul aria-busy="true" aria-label="Loading API keys">
            {Array.from({ length: 3 }).map((_, i) => (
              <li key={i} className="flex items-center gap-4 border-b border-line px-5 py-4 last:border-0">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 flex-1" />
                <Skeleton className="h-5 w-16 rounded-full" />
              </li>
            ))}
          </ul>
        ) : keys.isError ? (
          <EmptyState
            title="Couldn't load API keys"
            description={keys.error.message}
            action={
              <Button variant="secondary" onClick={() => keys.refetch()}>
                <RotateCw className="size-4" aria-hidden /> Try again
              </Button>
            }
          />
        ) : keys.data.length === 0 ? (
          <EmptyState
            icon={<KeyRound className="size-5" />}
            title="No API keys yet"
            description="Create a key to start sending requests to this project's endpoint."
            action={
              <Button onClick={() => setCreating(true)}>
                <Plus className="size-4" aria-hidden /> Create API key
              </Button>
            }
          />
        ) : (
          <ul aria-label="API keys">
            {keys.data.map((k) => (
              <li
                key={k.id}
                className={cn(
                  "grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 border-b border-line px-5 py-4 last:border-0 md:grid-cols-[1.2fr_1.6fr_0.8fr_0.9fr_auto]",
                  k.status === "revoked" && "bg-surface/60",
                )}
              >
                <span className={cn("truncate text-sm font-medium", k.status === "revoked" ? "text-muted" : "text-ink")}>
                  {k.name}
                </span>
                <code
                  className={cn(
                    "col-span-2 truncate font-mono text-[13px] md:col-span-1",
                    k.status === "revoked" ? "text-subtle line-through" : "text-ink-soft",
                  )}
                  aria-label={`Masked key ending in ${k.last4}`}
                >
                  {maskKey(k.prefix, k.last4)}
                </code>
                <span className="row-start-1 col-start-2 md:col-start-auto md:row-start-auto">
                  {k.status === "active" ? <Badge tone="success">Active</Badge> : <Badge>Revoked</Badge>}
                </span>
                <span className="text-xs text-muted md:text-sm">
                  <span className="md:hidden">Created </span>
                  {formatDate(k.createdAt)}
                </span>
                <span className="flex w-20 justify-end">
                  {k.status === "active" ? (
                    <Button variant="ghost" size="sm" className="text-danger hover:bg-danger-soft hover:text-danger" onClick={() => setRevoking(k)}>
                      Revoke<span className="sr-only"> {k.name}</span>
                    </Button>
                  ) : (
                    <span className="text-xs text-subtle" title="Revoked on">{k.revokedAt && (<><span className="sr-only">Revoked on </span>{formatDate(k.revokedAt)}</>)}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {keys.data && keys.data.length > 0 && (
        <p className="mt-4 text-sm text-muted">
          {activeCount} of 5 active keys used. Keys are only shown in full once, when created.{" "}
          <Link href="/docs#quickstart" className="font-medium text-brand-500 hover:underline">
            How to use your key
          </Link>
        </p>
      )}

      {project && <CreateKeyDialog project={project} open={creating} onClose={() => setCreating(false)} />}
      <RevokeKeyDialog apiKey={revoking} onClose={() => setRevoking(null)} />
    </>
  );
}

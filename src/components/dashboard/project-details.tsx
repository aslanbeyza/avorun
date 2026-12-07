"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, KeyRound } from "lucide-react";
import { Card, Skeleton } from "@/components/ui/primitives";
import { CopyButton } from "@/components/ui/copy-button";
import { NetworkBadge } from "./network-badge";
import { useApiKeys } from "@/hooks/use-api-keys";
import { getNetwork } from "@/lib/networks";
import { formatDate } from "@/lib/format";
import type { Project } from "@/lib/types";

export function rpcEndpoint(project: Project) {
  return `https://rpc.avorun.io/v1/${project.network}/<YOUR_API_KEY>`;
}

export function ProjectDetails({ project }: { project: Project }) {
  const keys = useApiKeys(project.id);
  const network = getNetwork(project.network);
  const activeKeys = keys.data?.filter((k) => k.status === "active").length;

  return (
    <Card className="overflow-hidden">
      <div className="border-b border-line p-6">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-lg font-semibold text-ink">{project.name}</h2>
          <NetworkBadge network={project.network} />
        </div>
        <p className="mt-1 font-mono text-xs text-subtle">{project.id}</p>
      </div>

      <dl className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
        {[
          ["Network", network.name],
          ["Chain ID", String(network.chainId)],
          ["Created", formatDate(project.createdAt)],
          ["Active keys", activeKeys === undefined ? null : String(activeKeys)],
        ].map(([label, value]) => (
          <div key={label} className="bg-white px-6 py-4">
            <dt className="text-xs font-medium text-subtle">{label}</dt>
            <dd className="mt-1 text-sm font-semibold text-ink">{value ?? <Skeleton className="h-5 w-8" />}</dd>
          </div>
        ))}
      </dl>

      <div className="space-y-2 border-t border-line p-6">
        <p className="text-xs font-medium text-subtle">HTTPS endpoint</p>
        <div className="flex items-center gap-2">
          <code className="min-w-0 flex-1 truncate rounded-lg border border-line bg-surface px-3 py-2 font-mono text-[13px] text-ink-soft">
            {rpcEndpoint(project)}
          </code>
          <CopyButton value={rpcEndpoint(project)} label="Copy endpoint" className="size-9" />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-line bg-surface/60 px-6 py-4">
        <Link
          href="/dashboard/api-keys"
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-brand-500 hover:bg-brand-50"
        >
          <KeyRound className="size-4" aria-hidden /> Manage API keys <ArrowRight className="size-3.5" aria-hidden />
        </Link>
        <Link
          href="/dashboard/analytics"
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-brand-500 hover:bg-brand-50"
        >
          <BarChart3 className="size-4" aria-hidden /> View analytics <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </Card>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, KeyRound, RotateCw, ServerCrash, Timer } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/primitives";
import { ApiError } from "@/lib/mock-api";
import { STATUS_INFO } from "./status";
import { cn } from "@/lib/cn";

const RETRY_AFTER_SECONDS = 10;

/** Full-panel error message tailored to the HTTP status the API returned. */
export function ApiErrorState({ error, onRetry, retrying }: { error: Error; onRetry: () => void; retrying?: boolean }) {
  const status = error instanceof ApiError ? error.status : 0;
  const info = status === 401 || status === 429 || status === 500 ? STATUS_INFO[status] : null;

  // 429: honour a (mock) Retry-After before enabling the retry button
  const [wait, setWait] = useState(status === 429 ? RETRY_AFTER_SECONDS : 0);
  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const Icon = status === 401 ? KeyRound : status === 429 ? Timer : status === 500 ? ServerCrash : AlertTriangle;
  const tone = info?.tone === "danger" || !info ? "bg-danger-soft text-danger" : "bg-warning-soft text-warning";

  return (
    <Card role="alert" className="flex flex-col items-center px-6 py-14 text-center">
      <span className={cn("grid size-12 place-items-center rounded-xl", tone)}>
        <Icon className="size-5" aria-hidden />
      </span>
      {info && <p className="mt-4 font-mono text-xs font-medium text-subtle">{info.label}</p>}
      <h2 className="mt-1 text-lg font-semibold text-ink">{info?.title ?? "Couldn't load analytics"}</h2>
      <p className="mt-2 max-w-md text-sm text-muted">{info?.description ?? error.message}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {status === 401 && <ButtonLink href="/dashboard/api-keys">Manage API keys</ButtonLink>}
        <Button variant={status === 401 ? "secondary" : "primary"} onClick={onRetry} disabled={wait > 0} loading={retrying}>
          <RotateCw className="size-4" aria-hidden />
          {wait > 0 ? `Retry in ${wait}s` : "Retry"}
        </Button>
      </div>
    </Card>
  );
}

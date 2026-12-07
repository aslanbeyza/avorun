"use client";

import { toast } from "sonner";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useRevokeApiKey } from "@/hooks/use-api-keys";
import { maskKey } from "@/lib/api-key";
import type { ApiKey } from "@/lib/types";

/** Confirmation step before an irreversible revoke. */
export function RevokeKeyDialog({ apiKey, onClose }: { apiKey: ApiKey | null; onClose: () => void }) {
  const revoke = useRevokeApiKey(apiKey?.projectId ?? "");

  async function confirm() {
    if (!apiKey) return;
    try {
      await revoke.mutateAsync(apiKey.id);
      toast.success(`"${apiKey.name}" was revoked`, {
        description: "Requests using this key will now be rejected with 401.",
      });
      onClose();
    } catch (err) {
      toast.error("Couldn't revoke key", { description: err instanceof Error ? err.message : "Please try again." });
    }
  }

  return (
    <Dialog
      open={Boolean(apiKey)}
      onClose={() => !revoke.isPending && onClose()}
      dismissible={!revoke.isPending}
      title="Revoke API key?"
      description="This can't be undone. Any app using this key will stop working immediately."
    >
      {apiKey && (
        <div className="rounded-lg border border-line bg-surface p-3">
          <p className="text-sm font-medium text-ink">{apiKey.name}</p>
          <p className="mt-0.5 font-mono text-xs text-muted">{maskKey(apiKey.prefix, apiKey.last4)}</p>
        </div>
      )}
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose} disabled={revoke.isPending} autoFocus>
          Cancel
        </Button>
        <Button variant="danger" onClick={confirm} loading={revoke.isPending}>
          {revoke.isPending ? "Revoking…" : "Revoke key"}
        </Button>
      </div>
    </Dialog>
  );
}

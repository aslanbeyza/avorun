"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { FieldError, Input, Label } from "@/components/ui/primitives";
import { useCreateApiKey } from "@/hooks/use-api-keys";
import { apiKeySchema, type ApiKeyFormValues } from "@/lib/schemas";
import type { Project } from "@/lib/types";

/**
 * Two-step dialog: (1) name the key, (2) reveal the full secret exactly once.
 * The secret only lives in this component's local state and is dropped on close —
 * after that, only the masked value exists anywhere in the app.
 */
export function CreateKeyDialog({ project, open, onClose }: { project: Project; open: boolean; onClose: () => void }) {
  const create = useCreateApiKey(project.id);
  const [secret, setSecret] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ApiKeyFormValues>({ resolver: zodResolver(apiKeySchema), defaultValues: { name: "" } });

  function close() {
    if (create.isPending) return;
    setSecret(null);
    reset();
    create.reset();
    onClose();
  }

  const onSubmit = handleSubmit(async ({ name }) => {
    try {
      const result = await create.mutateAsync(name);
      setSecret(result.secret);
      toast.success(`API key "${result.key.name}" created`);
    } catch (err) {
      toast.error("Couldn't create API key", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
    }
  });

  if (secret) {
    return (
      <Dialog open={open} onClose={close} title="Save your API key" className="max-w-lg">
        <div className="flex gap-3 rounded-lg border border-[#f7dfbd] bg-warning-soft p-3 text-sm text-warning">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <p>
            This is the only time the full key will be shown. Copy it now and store it somewhere safe.
            If you lose it, revoke it and create a new one.
          </p>
        </div>
        <Label htmlFor="new-secret" className="mt-5">
          API key
        </Label>
        <div className="flex items-center gap-2">
          <input
            id="new-secret"
            readOnly
            value={secret}
            onFocus={(e) => e.currentTarget.select()}
            className="h-10 min-w-0 flex-1 rounded-lg border border-line-strong bg-surface px-3 font-mono text-[13px] text-ink"
          />
          <CopyButton value={secret} label="Copy API key" className="size-10" />
        </div>
        <p className="mt-2 text-xs text-subtle">Demo key: it doesn&apos;t grant access to any real service.</p>
        <div className="mt-6 flex justify-end border-t border-line pt-5">
          <Button onClick={close}>I&apos;ve saved my key</Button>
        </div>
      </Dialog>
    );
  }

  return (
    <Dialog
      open={open}
      onClose={close}
      dismissible={!create.isPending}
      title="Create API key"
      description={`New key for ${project.name}.`}
    >
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <div>
          <Label htmlFor="key-name">Key name</Label>
          <Input
            id="key-name"
            placeholder="e.g. Production backend"
            autoFocus
            autoComplete="off"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "key-name-error" : "key-name-hint"}
            {...register("name")}
          />
          {errors.name ? (
            <FieldError id="key-name-error" message={errors.name.message} />
          ) : (
            <p id="key-name-hint" className="mt-1.5 text-xs text-subtle">
              A label to help you recognise where this key is used.
            </p>
          )}
        </div>
        <div className="flex justify-end gap-2 border-t border-line pt-5">
          <Button type="button" variant="secondary" onClick={close} disabled={create.isPending}>
            Cancel
          </Button>
          <Button type="submit" loading={create.isPending}>
            {create.isPending ? "Creating…" : "Create key"}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}

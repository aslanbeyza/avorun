"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label } from "@/components/ui/primitives";
import { useCreateProject } from "@/hooks/use-projects";
import { NETWORKS } from "@/lib/networks";
import { projectSchema, type ProjectFormValues } from "@/lib/schemas";
import { cn } from "@/lib/cn";

export function CreateProjectDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const create = useCreateProject();
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setError,
    formState: { errors },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: { name: "", network: undefined },
  });
  const selected = watch("network");

  function close() {
    if (create.isPending) return;
    reset();
    create.reset();
    onClose();
  }

  const onSubmit = handleSubmit(async (values) => {
    try {
      const project = await create.mutateAsync(values);
      toast.success(`Project "${project.name}" created`, { description: "It's now your active project." });
      reset();
      onClose();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      // Server-side validation (e.g. duplicate name) is shown on the field itself and as a toast
      setError("name", { message });
      toast.error("Couldn't create project", { description: message });
    }
  });

  return (
    <Dialog
      open={open}
      onClose={close}
      dismissible={!create.isPending}
      title="Create a new project"
      description="Projects group your API keys and usage for one app and network."
      className="max-w-lg"
    >
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <div>
          <Label htmlFor="project-name">Project name</Label>
          <Input
            id="project-name"
            placeholder="e.g. NFT Marketplace"
            autoFocus
            autoComplete="off"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "project-name-error" : undefined}
            {...register("name")}
          />
          <FieldError id="project-name-error" message={errors.name?.message} />
        </div>

        <fieldset aria-describedby={errors.network ? "network-error" : undefined}>
          <legend className="mb-1.5 text-sm font-medium text-ink">Blockchain network</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {NETWORKS.map((n) => (
              <label
                key={n.id}
                className={cn(
                  "flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-200",
                  selected === n.id ? "border-brand-500 bg-brand-50 text-brand-700" : "border-line hover:border-line-strong",
                )}
              >
                <input type="radio" value={n.id} className="sr-only" {...register("network")} />
                <span className="size-2 rounded-full" style={{ background: n.color }} aria-hidden />
                {n.name}
              </label>
            ))}
          </div>
          <FieldError id="network-error" message={errors.network?.message} />
        </fieldset>

        <div className="flex justify-end gap-2 border-t border-line pt-5">
          <Button type="button" variant="secondary" onClick={close} disabled={create.isPending}>
            Cancel
          </Button>
          <Button type="submit" loading={create.isPending}>
            {create.isPending ? "Creating…" : "Create project"}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}

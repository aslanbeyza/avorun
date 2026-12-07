import { getNetwork } from "@/lib/networks";
import type { NetworkId } from "@/lib/types";
import { cn } from "@/lib/cn";

export function NetworkBadge({ network, className }: { network: NetworkId; className?: string }) {
  const n = getNetwork(network);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-2 py-0.5 text-xs font-medium text-ink-soft",
        className,
      )}
    >
      <span className="size-1.5 rounded-full" style={{ background: n.color }} aria-hidden />
      {n.name}
    </span>
  );
}

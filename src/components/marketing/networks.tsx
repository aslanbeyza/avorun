import { NETWORKS } from "@/lib/networks";

export function SupportedNetworks() {
  return (
    <section id="networks" aria-labelledby="networks-title" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-brand-500">Supported networks</p>
            <h2 id="networks-title" className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              One key, six chains
            </h2>
          </div>
          <p className="max-w-sm text-muted">
            Ethereum mainnet and the leading L2s and EVM chains, all on the same API surface.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
          {NETWORKS.map((n, i) => (
            <li key={n.id} className="motion-rise flex flex-col gap-4 bg-white p-5 transition-colors duration-300 hover:bg-brand-50" style={{ animationDelay: `${i * 60}ms` }}>
              <span
                className="grid size-10 place-items-center rounded-full text-[11px] font-bold text-white"
                style={{ background: n.color }}
                aria-hidden
              >
                {n.short.slice(0, 3)}
              </span>
              <div>
                <p className="font-semibold text-ink">{n.name}</p>
                <p className="mt-0.5 font-mono text-xs text-subtle">Chain ID {n.chainId}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowUpRight, Database, History, Server } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Service {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
}

const SERVICES: Service[] = [
  {
    id: "rpc-nodes",
    icon: Server,
    title: "RPC Nodes",
    description: "Managed JSON-RPC and WebSocket endpoints, so your app talks to the chain without you running a node.",
    points: ["HTTPS & WebSocket endpoints", "Per-project API keys", "Usage & error analytics"],
  },
  {
    id: "archive-trace",
    icon: History,
    title: "Archive & Trace",
    description: "Query any historical block or state and replay transactions for indexing, auditing and debugging.",
    points: ["Full historical state", "debug_* and trace_* methods", "Built for indexers & explorers"],
  },
  {
    id: "web3-data-apis",
    icon: Database,
    title: "Web3 Data APIs",
    description: "Wallet, token, NFT, price and transaction data, decoded and ready to use through simple REST calls.",
    points: ["Balances & token metadata", "NFT ownership & transfers", "Prices and transaction history"],
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-brand-500">Products</p>
          <h2 id="services-title" className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Everything between your app and the chain
          </h2>
          <p className="mt-4 text-lg text-muted">
            Three building blocks, one dashboard. Start with an endpoint, add history and data when you need them.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {SERVICES.map(({ id, icon: Icon, title, description, points }, i) => (
            <li key={id} className="motion-rise" style={{ animationDelay: `${i * 90}ms` }}>
              <article
                id={id}
                className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[var(--shadow-pop)]"
              >
                <div className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-500">
                  <Icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{description}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-ink-soft">
                      <span className="size-1 rounded-full bg-brand-500" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/docs#${id}`}
                  className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-brand-500 hover:text-brand-700"
                >
                  Read the docs <span className="sr-only">for {title}</span>
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </Link>
              </article>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm text-muted">
          <span className="mr-2 rounded-full border border-line bg-white px-2 py-0.5 text-xs font-medium text-subtle">
            Coming soon
          </span>
          Streams &amp; Webhooks for real-time on-chain events, and Enterprise plans with dedicated capacity.
        </p>
      </div>
    </section>
  );
}

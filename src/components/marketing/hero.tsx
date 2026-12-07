import { ArrowRight, BookOpen } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { NETWORKS } from "@/lib/networks";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
      <div className="relative mx-auto grid max-w-6xl [&>*]:min-w-0 items-center gap-14 px-5 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pb-28 lg:pt-20">
        <div>
          <p className="motion-rise mb-6 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600">
            <span className="relative flex size-1.5" aria-hidden>
              <span className="motion-ping absolute inline-flex size-full rounded-full bg-brand-400 opacity-70" />
              <span className="relative size-1.5 rounded-full bg-brand-500" />
            </span>
            Public beta · Building toward launch
          </p>
          <h1
            id="hero-title"
            className="motion-rise text-[2.35rem] font-semibold leading-[1.05] tracking-[-0.035em] text-ink sm:text-6xl"
            style={{ animationDelay: "80ms" }}
          >
            Web3 infrastructure{" "}
            <span className="motion-sheen sm:block">that keeps running.</span>
          </h1>
          <p className="motion-rise mt-6 max-w-xl text-lg leading-relaxed text-muted" style={{ animationDelay: "160ms" }}>
            RPC nodes, archive &amp; trace access and ready-to-use Web3 data APIs, behind one API key. Build and scale
            on-chain apps without operating a single node.
          </p>
          <div className="motion-rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
            <ButtonLink href="/dashboard" size="lg">
              Get Started <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/docs" size="lg" variant="secondary">
              <BookOpen className="size-4" aria-hidden /> Explore Docs
            </ButtonLink>
          </div>
          <p className="motion-rise mt-8 text-sm text-subtle" style={{ animationDelay: "320ms" }}>
            Free during beta · {NETWORKS.length} networks · JSON-RPC &amp; REST
          </p>
        </div>

        <HeroComposition />
      </div>
    </section>
  );
}

function HeroComposition() {
  return (
    <div className="motion-rise relative min-w-0" style={{ animationDelay: "200ms" }} aria-hidden>
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-100/70 via-white to-white blur-2xl" />

      <div className="motion-beam overflow-hidden rounded-2xl p-px shadow-[var(--shadow-pop)]">
      <div className="overflow-hidden rounded-[15px] bg-white">
        <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
          </div>
          <span className="font-mono text-[11px] text-subtle">POST /v1/ethereum</span>
          <span className="w-10" />
        </div>
        <pre className="overflow-x-auto px-5 py-4 font-mono text-[12.5px] leading-6 text-ink-soft">
          <span className="text-subtle">$ </span>curl https://rpc.avorun.io/v1/ethereum/<span className="text-brand-500">$API_KEY</span> \{"\n"}
          {"  "}-d <span className="text-success">{`'{"jsonrpc":"2.0","method":"eth_blockNumber","id":1}'`}</span>
        </pre>
        <div className="border-t border-dashed border-line px-5 py-4">
          <div className="mb-2 flex items-center gap-2 text-[11px] font-medium">
            <span className="rounded bg-success-soft px-1.5 py-0.5 text-success">200 OK</span>
            <span className="text-subtle">42 ms</span>
          </div>
          <pre className="font-mono text-[12.5px] leading-6 text-ink-soft">
            {`{ "jsonrpc": "2.0", "id": 1, "result": "0x14a3f2c" }`}
          </pre>
        </div>
      </div>
      </div>

      <div className="motion-float relative -mt-6 ml-auto mr-4 w-[78%] rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-pop)] sm:mr-8">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold text-ink">Requests · last 7 days</span>
          <span className="text-[11px] text-subtle">demo data</span>
        </div>
        <div className="flex h-16 items-end gap-1.5">
          {[38, 52, 44, 63, 58, 77, 90].map((h, i) => (
            <div key={i} className="flex h-full flex-1 flex-col justify-end gap-0.5">
              <div className="motion-bar rounded-sm bg-danger/70" style={{ height: `${Math.max(3, h * 0.06)}%`, animationDelay: `${120 + i * 70}ms` }} />
              <div className="motion-bar rounded-sm bg-brand-500" style={{ height: `${h}%`, animationDelay: `${i * 70}ms` }} />
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {NETWORKS.map((n) => (
            <span key={n.id} className="inline-flex items-center gap-1 rounded-full border border-line px-2 py-0.5 text-[10.5px] text-muted">
              <span className="size-1.5 rounded-full" style={{ background: n.color }} />
              {n.short}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

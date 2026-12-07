import type { Metadata } from "next";
import { PageIntro } from "@/components/marketing/page-intro";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Quickstart for Avorun RPC nodes, archive & trace and Web3 data APIs.",
};

const SECTIONS = [
  {
    id: "quickstart",
    title: "Quickstart",
    body: "Create a project in the dashboard, choose a network and generate an API key. Your key is shown once, so store it somewhere safe.",
    code: `curl https://rpc.avorun.io/v1/ethereum/$AVORUN_KEY \\
  -H "content-type: application/json" \\
  -d '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}'`,
  },
  {
    id: "rpc-nodes",
    title: "RPC Nodes",
    body: "Standard Ethereum JSON-RPC over HTTPS and WebSocket. Swap the network segment to target another chain.",
    code: `const provider = new JsonRpcProvider(
  \`https://rpc.avorun.io/v1/base/\${process.env.AVORUN_KEY}\`
);`,
  },
  {
    id: "archive-trace",
    title: "Archive & Trace",
    body: "Historical state and transaction replay via debug_* and trace_* methods.",
    code: `{"jsonrpc":"2.0","method":"debug_traceTransaction","params":["0x…", {"tracer":"callTracer"}],"id":1}`,
  },
  {
    id: "web3-data-apis",
    title: "Web3 Data APIs",
    body: "REST endpoints for balances, tokens, NFTs, prices and transactions.",
    code: `GET https://api.avorun.io/v1/ethereum/wallets/0x…/tokens
Authorization: Bearer $AVORUN_KEY`,
  },
  {
    id: "errors",
    title: "Errors",
    body: "401 means the key is missing or revoked, 429 means you hit the rate limit (retry with backoff), 500 is a server-side error worth retrying.",
  },
];

export default function DocsPage() {
  return (
    <>
      <PageIntro eyebrow="Documentation" title="Build on Avorun">
        A short demo of the developer docs. The endpoints below are illustrative only.
      </PageIntro>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 md:grid-cols-[200px_1fr] [&>*]:min-w-0">
        <nav aria-label="Docs sections" className="md:sticky md:top-24 md:self-start">
          <ul className="flex flex-wrap gap-2 md:flex-col md:gap-1">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="block rounded-md px-2 py-1.5 text-sm text-muted hover:bg-surface hover:text-ink">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-12">
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="text-2xl font-semibold tracking-tight">{s.title}</h2>
              <p className="mt-2 max-w-2xl text-muted">{s.body}</p>
              {s.code && (
                <pre className="mt-4 overflow-x-auto rounded-xl border border-line bg-surface p-4 font-mono text-[13px] leading-6 text-ink-soft">
                  {s.code}
                </pre>
              )}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

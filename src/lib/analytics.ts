import type { DailyUsage, NetworkId, ProjectAnalytics, RpcRequestLog, RpcStatusCode, UsageStats } from "./types";

/** Small deterministic PRNG so every project gets stable, "realistic" demo data. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}

export const RPC_METHODS = [
  "eth_blockNumber",
  "eth_getBalance",
  "eth_call",
  "eth_getLogs",
  "eth_sendRawTransaction",
  "eth_getTransactionReceipt",
  "eth_chainId",
  "debug_traceTransaction",
] as const;

const DAY = 86_400_000;

function toDateKey(d: Date) {
  return d.toISOString().slice(0, 10);
}

export function generateProjectAnalytics(projectId: string, network: NetworkId, now = new Date()): ProjectAnalytics {
  const rand = mulberry32(hash(projectId));
  const scale = 4_000 + Math.floor(rand() * 26_000); // project "size"
  const errorRate = 0.008 + rand() * 0.035;

  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const daily: DailyUsage[] = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today.getTime() - (6 - i) * DAY);
    const weekday = date.getUTCDay();
    const weekendDip = weekday === 0 || weekday === 6 ? 0.72 : 1;
    const growth = 0.85 + i * 0.04;
    const total = Math.round(scale * weekendDip * growth * (0.85 + rand() * 0.3));
    // one "bad day" with an error spike makes the chart worth reading
    const spike = i === 3 + Math.floor(rand() * 3) ? 2.5 + rand() * 2 : 1;
    const failed = Math.round(total * errorRate * spike);
    return { date: toDateKey(date), success: total - failed, failed };
  });

  const requests: RpcRequestLog[] = Array.from({ length: 48 }, (_, i) => {
    const r = rand();
    const status: RpcStatusCode = r < errorRate * 4 ? ([401, 429, 500] as const)[Math.floor(rand() * 3)] : 200;
    const method = RPC_METHODS[Math.floor(rand() * RPC_METHODS.length)];
    const heavy = method === "eth_getLogs" || method === "debug_traceTransaction";
    const base = heavy ? 140 : 28;
    const responseTimeMs = Math.round(base + rand() * (heavy ? 420 : 90) + (status === 500 ? 300 : 0));
    const timestamp = new Date(now.getTime() - i * (4 + rand() * 30) * 60_000).toISOString();
    return { id: `${projectId}-req-${i}`, timestamp, network, method, status, responseTimeMs };
  });

  return { stats: computeStats(daily, requests), daily, requests };
}

export function computeStats(daily: DailyUsage[], requests: RpcRequestLog[]): UsageStats {
  const successfulRequests = daily.reduce((s, d) => s + d.success, 0);
  const failedRequests = daily.reduce((s, d) => s + d.failed, 0);
  const avg = requests.length ? requests.reduce((s, r) => s + r.responseTimeMs, 0) / requests.length : 0;
  return {
    totalRequests: successfulRequests + failedRequests,
    successfulRequests,
    failedRequests,
    avgResponseTimeMs: Math.round(avg),
  };
}

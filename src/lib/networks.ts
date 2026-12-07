import type { NetworkId } from "./types";

export interface NetworkInfo {
  id: NetworkId;
  name: string;
  short: string;
  chainId: number;
  /** Accent colour used only for small network badges / dots. */
  color: string;
}

export const NETWORKS: readonly NetworkInfo[] = [
  { id: "ethereum", name: "Ethereum", short: "ETH", chainId: 1, color: "#627EEA" },
  { id: "base", name: "Base", short: "BASE", chainId: 8453, color: "#0052FF" },
  { id: "arbitrum", name: "Arbitrum", short: "ARB", chainId: 42161, color: "#28A0F0" },
  { id: "optimism", name: "Optimism", short: "OP", chainId: 10, color: "#FF0420" },
  { id: "polygon", name: "Polygon", short: "POL", chainId: 137, color: "#8247E5" },
  { id: "bnb", name: "BNB Chain", short: "BNB", chainId: 56, color: "#E8A90C" },
] as const;

export const NETWORK_IDS = NETWORKS.map((n) => n.id) as [NetworkId, ...NetworkId[]];

export function getNetwork(id: NetworkId): NetworkInfo {
  const n = NETWORKS.find((x) => x.id === id);
  if (!n) throw new Error(`Unknown network: ${id}`);
  return n;
}

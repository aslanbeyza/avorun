/**
 * Domain models shared by the dashboard (Task 2) and analytics (Task 3).
 */

export type NetworkId = "ethereum" | "base" | "arbitrum" | "optimism" | "polygon" | "bnb";

export interface Project {
  id: string;
  name: string;
  network: NetworkId;
  createdAt: string; // ISO date
}

export type ApiKeyStatus = "active" | "revoked";

/**
 * An API key as stored/listed. The full secret is never persisted:
 * only a prefix + last 4 chars are kept so the list can show a masked value.
 */
export interface ApiKey {
  id: string;
  projectId: string;
  name: string;
  prefix: string;
  last4: string;
  status: ApiKeyStatus;
  createdAt: string;
  revokedAt?: string;
}

/** Returned once by createApiKey — the only moment the full secret exists. */
export interface CreatedApiKey {
  key: ApiKey;
  secret: string;
}

export type RpcStatusCode = 200 | 401 | 429 | 500;

export interface RpcRequestLog {
  id: string;
  timestamp: string;
  network: NetworkId;
  method: string;
  status: RpcStatusCode;
  responseTimeMs: number;
}

export interface DailyUsage {
  date: string; // YYYY-MM-DD
  success: number;
  failed: number;
}

export interface UsageStats {
  totalRequests: number;
  successfulRequests: number;
  failedRequests: number;
  avgResponseTimeMs: number;
}

export interface ProjectAnalytics {
  stats: UsageStats;
  daily: DailyUsage[];
  requests: RpcRequestLog[];
}

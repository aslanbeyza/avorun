export type NetworkId = "ethereum" | "base" | "arbitrum" | "optimism" | "polygon" | "bnb";

export interface Project {
  id: string;
  name: string;
  network: NetworkId;
  createdAt: string;
}

export type ApiKeyStatus = "active" | "revoked";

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
  date: string;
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

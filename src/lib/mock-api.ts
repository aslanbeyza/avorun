/**
 * Mock backend. Every function is async and adds latency so the UI has to handle
 * real loading / error states. Data lives in localStorage so it survives reloads.
 * Swapping this file for real fetch() calls would not change any component.
 */
import { generateProjectAnalytics } from "./analytics";
import { generateSecret, KEY_PREFIX } from "./api-key";
import type { ApiKey, CreatedApiKey, NetworkId, Project, ProjectAnalytics, RpcStatusCode } from "./types";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

interface Db {
  version: 1;
  projects: Project[];
  keys: ApiKey[];
}

const STORAGE_KEY = "avorun.mock-db";
const MAX_PROJECTS = 10;

function seed(): Db {
  const now = Date.now();
  const iso = (daysAgo: number) => new Date(now - daysAgo * 86_400_000).toISOString();
  return {
    version: 1,
    projects: [
      { id: "prj_nftmarket", name: "NFT Marketplace", network: "ethereum", createdAt: iso(34) },
      { id: "prj_defidash", name: "DeFi Dashboard", network: "base", createdAt: iso(12) },
      { id: "prj_walletapp", name: "Wallet App", network: "polygon", createdAt: iso(3) },
    ],
    keys: [
      { id: "key_1", projectId: "prj_nftmarket", name: "Production", prefix: KEY_PREFIX, last4: "9fQe", status: "active", createdAt: iso(30) },
      { id: "key_2", projectId: "prj_nftmarket", name: "Staging", prefix: KEY_PREFIX, last4: "tX2b", status: "active", createdAt: iso(21) },
      { id: "key_3", projectId: "prj_nftmarket", name: "Old backend", prefix: KEY_PREFIX, last4: "M0aa", status: "revoked", createdAt: iso(33), revokedAt: iso(20) },
      { id: "key_4", projectId: "prj_defidash", name: "Frontend", prefix: KEY_PREFIX, last4: "Lp7c", status: "active", createdAt: iso(11) },
    ],
  };
}

let memoryDb: Db | null = null;

function load(): Db {
  if (memoryDb) return memoryDb;
  if (typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Db;
        if (parsed.version === 1) return (memoryDb = parsed);
      }
    } catch {
      /* corrupted or unavailable storage → reseed */
    }
  }
  memoryDb = seed();
  save(memoryDb);
  return memoryDb;
}

function save(db: Db) {
  memoryDb = db;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    /* storage may be unavailable (private mode) — keep in memory */
  }
}

/** Test/demo helper: drop all local changes and go back to seed data. */
export function resetMockDb() {
  memoryDb = null;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {}
}

let latencyMs = 450;
/** Tests set this to 0. */
export function setMockLatency(ms: number) {
  latencyMs = ms;
}

function delay<T>(value: T, ms = latencyMs): Promise<T> {
  const jitter = ms ? Math.random() * ms * 0.5 : 0;
  return new Promise((resolve) => setTimeout(() => resolve(value), ms + jitter));
}

function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

/* ---------------- Projects ---------------- */

export async function listProjects(): Promise<Project[]> {
  const db = load();
  return delay([...db.projects].sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
}

export async function createProject(input: { name: string; network: NetworkId }): Promise<Project> {
  await delay(null);
  const db = load();
  const name = input.name.trim();
  if (db.projects.some((p) => p.name.toLowerCase() === name.toLowerCase())) {
    throw new ApiError(409, `A project named "${name}" already exists.`);
  }
  if (db.projects.length >= MAX_PROJECTS) {
    throw new ApiError(403, `Beta accounts are limited to ${MAX_PROJECTS} projects.`);
  }
  const project: Project = { id: uid("prj"), name, network: input.network, createdAt: new Date().toISOString() };
  save({ ...db, projects: [...db.projects, project] });
  return project;
}

/* ---------------- API keys ---------------- */

export async function listApiKeys(projectId: string): Promise<ApiKey[]> {
  const db = load();
  const keys = db.keys
    .filter((k) => k.projectId === projectId)
    .sort((a, b) => (a.status === b.status ? b.createdAt.localeCompare(a.createdAt) : a.status === "active" ? -1 : 1));
  return delay(keys);
}

export async function createApiKey(projectId: string, name: string): Promise<CreatedApiKey> {
  await delay(null);
  const db = load();
  if (!db.projects.some((p) => p.id === projectId)) throw new ApiError(404, "Project not found.");
  const active = db.keys.filter((k) => k.projectId === projectId && k.status === "active");
  if (active.length >= 5) throw new ApiError(403, "A project can have at most 5 active keys. Revoke one first.");

  const secret = generateSecret();
  const key: ApiKey = {
    id: uid("key"),
    projectId,
    name: name.trim(),
    prefix: KEY_PREFIX,
    last4: secret.slice(-4),
    status: "active",
    createdAt: new Date().toISOString(),
  };
  // Only metadata is stored — the full secret leaves this function once and is never persisted.
  save({ ...db, keys: [...db.keys, key] });
  return { key, secret };
}

export async function revokeApiKey(keyId: string): Promise<ApiKey> {
  await delay(null);
  const db = load();
  const key = db.keys.find((k) => k.id === keyId);
  if (!key) throw new ApiError(404, "API key not found.");
  if (key.status === "revoked") throw new ApiError(409, "This key is already revoked.");
  const updated: ApiKey = { ...key, status: "revoked", revokedAt: new Date().toISOString() };
  save({ ...db, keys: db.keys.map((k) => (k.id === keyId ? updated : k)) });
  return updated;
}

/* ---------------- Analytics ---------------- */

export type SimulatedResponse = 200 | Exclude<RpcStatusCode, 200>;

const ERROR_MESSAGES: Record<Exclude<RpcStatusCode, 200>, string> = {
  401: "Unauthorized",
  429: "Too Many Requests",
  500: "Internal Server Error",
};

export async function getProjectAnalytics(projectId: string, simulate: SimulatedResponse = 200): Promise<ProjectAnalytics> {
  await delay(null, latencyMs + 250);
  if (simulate !== 200) throw new ApiError(simulate, ERROR_MESSAGES[simulate]);
  const project = load().projects.find((p) => p.id === projectId);
  if (!project) throw new ApiError(404, "Project not found.");
  return generateProjectAnalytics(project.id, project.network);
}

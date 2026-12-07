import { beforeEach, describe, expect, it } from "vitest";
import {
  ApiError,
  createApiKey,
  createProject,
  getProjectAnalytics,
  listApiKeys,
  listProjects,
  resetMockDb,
  revokeApiKey,
  setMockLatency,
} from "./mock-api";

beforeEach(() => {
  setMockLatency(0);
  resetMockDb();
});

describe("projects", () => {
  it("seeds demo projects", async () => {
    expect((await listProjects()).length).toBeGreaterThan(0);
  });

  it("creates a project and rejects duplicate names (case-insensitive)", async () => {
    const p = await createProject({ name: "Bridge Monitor", network: "arbitrum" });
    expect(p.network).toBe("arbitrum");
    await expect(createProject({ name: "bridge monitor", network: "base" })).rejects.toMatchObject({ status: 409 });
  });
});

describe("api keys", () => {
  it("returns the full secret once and stores only masked metadata", async () => {
    const { key, secret } = await createApiKey("prj_defidash", "CI");
    expect(secret).toMatch(/^avr_demo_[A-Za-z0-9]{32}$/);
    expect(key.last4).toBe(secret.slice(-4));

    const stored = JSON.stringify(window.localStorage.getItem("avorun.mock-db"));
    expect(stored).not.toContain(secret);
    expect((await listApiKeys("prj_defidash")).some((k) => k.id === key.id)).toBe(true);
  });

  it("revokes a key and refuses to revoke it twice", async () => {
    const { key } = await createApiKey("prj_defidash", "Temp");
    const revoked = await revokeApiKey(key.id);
    expect(revoked.status).toBe("revoked");
    expect(revoked.revokedAt).toBeDefined();
    await expect(revokeApiKey(key.id)).rejects.toBeInstanceOf(ApiError);
  });

  it("limits a project to 5 active keys", async () => {
    // prj_defidash starts with 1 active key
    for (let i = 0; i < 4; i++) await createApiKey("prj_defidash", `k${i}`);
    await expect(createApiKey("prj_defidash", "one too many")).rejects.toMatchObject({ status: 403 });
  });
});

describe("analytics", () => {
  it("returns consistent stats for a project", async () => {
    const a = await getProjectAnalytics("prj_nftmarket");
    expect(a.daily).toHaveLength(7);
    expect(a.stats.totalRequests).toBe(a.stats.successfulRequests + a.stats.failedRequests);
    expect(a.requests.every((r) => r.network === "ethereum")).toBe(true);
  });

  it("is deterministic per project and differs between projects", async () => {
    const a1 = await getProjectAnalytics("prj_nftmarket");
    const a2 = await getProjectAnalytics("prj_nftmarket");
    const b = await getProjectAnalytics("prj_defidash");
    expect(a1.stats.totalRequests).toBe(a2.stats.totalRequests);
    expect(a1.stats.totalRequests).not.toBe(b.stats.totalRequests);
  });

  it.each([401, 429, 500] as const)("surfaces simulated %i errors as ApiError", async (status) => {
    await expect(getProjectAnalytics("prj_nftmarket", status)).rejects.toMatchObject({ status });
  });
});

import { describe, expect, it } from "vitest";
import { maskKey } from "./api-key";
import { projectSchema } from "./schemas";
import { filterRequests } from "@/components/analytics/requests-table";
import type { RpcRequestLog } from "./types";

describe("maskKey", () => {
  it("reveals only the last 4 characters", () => {
    expect(maskKey("avr_demo_", "AbCd")).toBe("avr_demo_••••••••••••AbCd");
  });
});

describe("projectSchema", () => {
  it("accepts a valid project", () => {
    expect(projectSchema.safeParse({ name: "My dApp", network: "base" }).success).toBe(true);
  });
  it.each([
    [{ name: "ab", network: "base" }, "at least 3"],
    [{ name: "x".repeat(41), network: "base" }, "40 characters"],
    [{ name: "Bad<name>", network: "base" }, "Use letters"],
    [{ name: "Fine name", network: "solana" }, "network"],
  ])("rejects %j", (input, message) => {
    const r = projectSchema.safeParse(input);
    expect(r.success).toBe(false);
    expect(JSON.stringify(r.error?.issues)).toContain(message);
  });
});

describe("filterRequests", () => {
  const row = (id: string, method: string, status: RpcRequestLog["status"]): RpcRequestLog => ({
    id,
    method,
    status,
    network: "ethereum",
    timestamp: new Date().toISOString(),
    responseTimeMs: 10,
  });
  const rows = [row("1", "eth_call", 200), row("2", "eth_getLogs", 429), row("3", "eth_call", 500), row("4", "eth_chainId", 401)];
  const base = { status: "all", method: "all", query: "" } as const;

  it("filters by status group and exact code", () => {
    expect(filterRequests(rows, { ...base, status: "success" }).map((r) => r.id)).toEqual(["1"]);
    expect(filterRequests(rows, { ...base, status: "error" })).toHaveLength(3);
    expect(filterRequests(rows, { ...base, status: "429" }).map((r) => r.id)).toEqual(["2"]);
  });

  it("combines method and free-text filters", () => {
    expect(filterRequests(rows, { ...base, method: "eth_call", status: "error" }).map((r) => r.id)).toEqual(["3"]);
    expect(filterRequests(rows, { ...base, query: "LOGS" }).map((r) => r.id)).toEqual(["2"]);
    expect(filterRequests(rows, { ...base, query: "401" }).map((r) => r.id)).toEqual(["4"]);
  });
});

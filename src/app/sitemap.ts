import type { MetadataRoute } from "next";

const BASE = "https://avorun.example";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/pricing", "/docs", "/about", "/contact"].map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.6,
  }));
}

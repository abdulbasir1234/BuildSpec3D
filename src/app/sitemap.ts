import type { MetadataRoute } from "next";
import { CATEGORIES, SITE_URL, TOOLS } from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-19T00:00:00Z");

  const staticRoutes = [
    "",
    "/about",
    "/editorial-standards",
    "/contact",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${SITE_URL}${path || "/"}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.5,
  }));

  const categoryRoutes = CATEGORIES.map((c) => ({
    url: `${SITE_URL}${c.href}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const toolRoutes = TOOLS.map((t) => ({
    url: `${SITE_URL}${t.href}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...categoryRoutes, ...toolRoutes];
}

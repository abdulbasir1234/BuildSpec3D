import type { MetadataRoute } from "next";
import { CATEGORIES, SITE_URL, TOOLS } from "@/data/catalog";
import { PITCH_PAGES } from "@/data/pitch-pages";
import { WATTS_PAGES } from "@/data/watts-pages";

const LAUNCH_DATE = new Date("2026-12-19T00:00:00Z");
const UPDATED_DATE = new Date("2026-12-26T00:00:00Z");

const UPDATED_PATHS = new Set<string>([
  "/",
  "/editorial-standards",
  "/guides",
  "/roofing/pitch-calculator",
  "/roofing/metal-roofing-calculator",
  "/roofing/rafter-length-calculator",
  "/electrical/watts-to-amps-calculator",
  "/electrical/generator-size-calculator",
  "/electrical/nec-ampacity-chart",
  "/solar-hvac/solar-panel-calculator",
]);

const GUIDE_PATHS = [
  "/guides",
  "/guides/metal-roof-vs-asphalt-shingles-cost",
  "/guides/what-size-generator-for-sump-pump-and-house",
  "/guides/how-to-calculate-rafter-length-and-birdsmouth",
];

function lastModFor(path: string): Date {
  return UPDATED_PATHS.has(path) ? UPDATED_DATE : LAUNCH_DATE;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/editorial-standards",
    "/contact",
    "/privacy",
    "/terms",
  ].map((path) => {
    const normalized = path || "/";
    return {
      url: `${SITE_URL}${normalized}`,
      lastModified: lastModFor(normalized),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1.0 : path === "/editorial-standards" ? 0.7 : 0.5,
    };
  });

  const categoryRoutes = CATEGORIES.map((c) => ({
    url: `${SITE_URL}${c.href}`,
    lastModified: lastModFor(c.href),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const toolRoutes = TOOLS.map((t) => ({
    url: `${SITE_URL}${t.href}`,
    lastModified: lastModFor(t.href),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const pitchRoutes = PITCH_PAGES.map((p) => ({
    url: `${SITE_URL}/roofing/pitch-calculator/${p.slug}`,
    lastModified: UPDATED_DATE,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const wattsRoutes = WATTS_PAGES.map((w) => ({
    url: `${SITE_URL}/electrical/watts-to-amps-calculator/${w.slug}`,
    lastModified: UPDATED_DATE,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const guideRoutes = GUIDE_PATHS.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: UPDATED_DATE,
    changeFrequency: "monthly" as const,
    priority: path === "/guides" ? 0.8 : 0.85,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...toolRoutes,
    ...pitchRoutes,
    ...wattsRoutes,
    ...guideRoutes,
  ];
}

import type { MetadataRoute } from "next";
import { guides } from "@/data/guides";
import { games } from "@/data/games";
import { SITE_URL } from "@/lib/site";

const STATIC_ROUTES = [
  "", "/builder", "/check-pc", "/fps", "/bottleneck", "/upgrade", "/compare",
  "/guides", "/methodology", "/about", "/contact", "/privacy", "/terms", "/saved-builds",
  "/gaming-pc-under-500", "/gaming-pc-under-750", "/gaming-pc-under-1000", "/gaming-pc-under-1500", "/gaming-pc-under-2000",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));

  const guideEntries: MetadataRoute.Sitemap = guides.map((g) => ({
    url: `${SITE_URL}/guides/${g.slug}`,
    lastModified: new Date(g.updatedDate),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const gameEntries: MetadataRoute.Sitemap = games.map((g) => ({
    url: `${SITE_URL}/games/${g.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...guideEntries, ...gameEntries];
}

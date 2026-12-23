import type { MetadataRoute } from "next";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.punjabbhangracrew.com";
  const store = await readStore();

  const staticRoutes = [
    "",
    "/services",
    "/corporate-events",
    "/weddings",
    "/gallery",
    "/about",
    "/contact",
    "/book",
    "/locations",
    "/journal",
    "/privacy-policy",
    "/cookie-policy",
    "/terms",
    "/booking-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.85,
  }));

  const serviceRoutes = store.services.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const locationRoutes = store.locations
    .filter((l) => l.active)
    .map((l) => ({
      url: `${baseUrl}/locations/${l.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  const articleRoutes = store.articles
    .filter((a) => a.published)
    .map((a) => ({
      url: `${baseUrl}/journal/${a.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...locationRoutes,
    ...articleRoutes,
  ];
}

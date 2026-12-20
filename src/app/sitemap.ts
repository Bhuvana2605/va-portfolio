import type { MetadataRoute } from "next";
import { portfolioConfig } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = portfolioConfig.siteUrl;
  const routes = [
    "",
    "/about",
    "/services",
    "/projects",
    "/tools",
    "/experience",
    "/contact",
    "/projects/executive-support",
    "/projects/client-management",
    "/projects/catalystops-ai",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-20"),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : route.startsWith("/projects/") ? 0.9 : 0.8,
  }));
}

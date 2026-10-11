import { MetadataRoute } from "next";
import { PROPERTIES } from "@/data/properties";
import { ARTICLES } from "@/app/journal/page";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://aurelis-developments.vercel.app";

  const staticRoutes = [
    "",
    "/projects",
    "/about",
    "/journal",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const propertyRoutes = PROPERTIES.map((property) => ({
    url: `${baseUrl}/projects/${property.id}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const articleRoutes = ARTICLES.map((article) => ({
    url: `${baseUrl}/journal/${article.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...propertyRoutes, ...articleRoutes];
}

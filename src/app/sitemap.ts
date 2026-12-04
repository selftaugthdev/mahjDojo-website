import type { MetadataRoute } from "next";
import { absoluteUrl, publicRoutes } from "@/content/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({ url: absoluteUrl(route.path), lastModified: route.lastModified, changeFrequency: route.path === "/" ? "weekly" as const : "monthly" as const, priority: route.priority }));
}

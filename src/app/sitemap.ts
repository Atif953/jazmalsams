import type { MetadataRoute } from "next";
import { ALL_ROUTES, SITE_META } from "@/config/site";

/**
 * Generates /sitemap.xml containing all 29 canonical public routes.
 * Excludes /api/* and internal routes automatically because it reads ALL_ROUTES.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return ALL_ROUTES.map((route) => {
    const isHome = route.path === "/";
    const isCore = route.group === "core";
    const isLegal = route.group === "legal";

    return {
      url: `${SITE_META.url}${isHome ? "" : route.path}`,
      lastModified,
      changeFrequency: isHome
        ? "weekly"
        : isLegal
          ? "yearly"
          : isCore
            ? "monthly"
            : "monthly",
      priority: isHome ? 1.0 : isCore ? 0.9 : isLegal ? 0.4 : 0.8,
    };
  });
}

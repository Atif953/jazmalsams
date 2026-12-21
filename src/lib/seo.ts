import type { Metadata } from "next";
import { SITE_META } from "@/config/site";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
}

/**
 * Generates consistent, unique route-level metadata with canonical URL,
 * Open Graph, and Twitter Card metadata across all 29 routes.
 */
export function buildPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${SITE_META.url}${canonicalPath === "/" ? "" : canonicalPath}`;
  const fullTitle = `${title} | ${SITE_META.brand} (${SITE_META.shortMark})`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      siteName: `${SITE_META.brand} (${SITE_META.shortMark})`,
      title: fullTitle,
      description,
      url,
      locale: "en_US",
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

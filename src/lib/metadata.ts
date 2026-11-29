import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getMessages } from "@/locales";

export function getMetadataBase(): URL {
  const prodUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (prodUrl) {
    return new URL(prodUrl.startsWith("http") ? prodUrl : `https://${prodUrl}`);
  }
  return new URL("http://localhost:3000");
}

/** Builds consistent tab, Open Graph, and Twitter metadata for a page. */
export function createPageMetadata(title: string, description: string): Metadata {
  const fullTitle = `${title} · ${siteConfig.siteName}`;
  const ogAlt = `${siteConfig.siteName} — ${getMessages().meta.ogAlt}`;
  const ogImage = { url: "/opengraph-image", width: 1200, height: 630, alt: ogAlt };

  return {
    title,
    description,
    openGraph: {
      title: fullTitle,
      description,
      siteName: siteConfig.siteName,
      locale: "uz_UZ",
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

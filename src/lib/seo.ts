import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface SeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

const defaultKeywords = [
  "Trade With BitWizards",
  "forex signals",
  "gold XAUUSD analysis",
  "forex education",
  "trading risk management",
  "Exness partner code jq8rmoer3e",
  "XM partner code YXBX7",
  "forex master course",
];

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: SeoOptions): Metadata {
  const canonical = path.startsWith("/") ? path : `/${path}`;
  const fullTitle = `${title} | ${siteConfig.brand.name}`;
  const mergedKeywords = Array.from(new Set([...keywords, ...defaultKeywords]));

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.brand.name,
      title: fullTitle,
      description,
      url: `${siteConfig.siteUrl}${canonical === "/" ? "" : canonical}`,
      images: [
        {
          url: "/media/Trade%20With%20BitWizards%20Neon%20Trading%20Kit-2.webp",
          width: 1024,
          height: 682,
          alt: "Trade With BitWizards — Forex & Gold Analysis, Signals & Education",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/media/Trade%20With%20BitWizards%20Neon%20Trading%20Kit-2.webp"],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { analysisNotes } from "@/content/analysis";
import { educationArticles } from "@/content/education";
import { blogPosts } from "@/content/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const staticRoutes = [
    "",
    "/signals",
    "/partners",
    "/about",
    "/analysis",
    "/journal",
    "/education",
    "/risk-management",
    "/resources",
    "/blog",
    "/contact",
    "/risk-disclosure",
    "/disclaimer",
    "/affiliate-disclosure",
    "/methodology",
    "/privacy-policy",
    "/cookie-policy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const analysisRoutes = analysisNotes.map((note) => ({
    url: `${baseUrl}/analysis/${note.slug}`,
    lastModified: new Date(note.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const educationRoutes = educationArticles.map((article) => ({
    url: `${baseUrl}/education/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...analysisRoutes, ...educationRoutes, ...blogRoutes];
}

import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/seo-config";
import { CONDITIONS } from "@/data/conditions";
import { BLOG_POSTS } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    "",
    "/programs",
    "/products",
    "/progno",
    "/second-opinions",
    "/contact",
    "/blog",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.8,
  }));

  const conditionRoutes = CONDITIONS.map((c) => ({
    url: `${base}/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const cityRoutes = SITE_CONFIG.deliveryCitiesSlug.map((city) => ({
    url: `${base}/meal-delivery/${city}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...conditionRoutes, ...cityRoutes, ...blogRoutes];
}

import type { MetadataRoute } from "next";
import { sitemapRoutes } from "@/content/seo";
import { newsArticles, usedCategories } from "@/content/nieuws";
import { absoluteUrl } from "@/schemas/seo";

export const dynamic = "force-static";

// Nieuws komt pas in de sitemap zodra er echte artikelen zijn.
function newsRoutes(): MetadataRoute.Sitemap {
  if (newsArticles.length === 0) return [];
  return [
    { url: absoluteUrl("/nieuws/"), changeFrequency: "daily", priority: 0.8 },
    ...newsArticles.map((article) => ({
      url: absoluteUrl(`/nieuws/${article.slug}/`),
      lastModified: article.datePublished,
      changeFrequency: "monthly" as const,
      priority: 0.7
    })),
    ...usedCategories().map((category) => ({
      url: absoluteUrl(`/nieuws/categorie/${category.slug}/`),
      changeFrequency: "weekly" as const,
      priority: 0.5
    }))
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...sitemapRoutes.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified: route.lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...newsRoutes()
  ];
}

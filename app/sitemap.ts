import type { MetadataRoute } from "next";
import { sitemapRoutes } from "@/content/seo";
import { newsArticles, sortedNewsArticles, usedCategories } from "@/content/nieuws";
import { absoluteUrl } from "@/schemas/seo";

export const dynamic = "force-static";

// Nieuws komt pas in de sitemap zodra er echte artikelen zijn.
function newsRoutes(): MetadataRoute.Sitemap {
  const sorted = sortedNewsArticles();
  if (sorted.length === 0) return [];
  return [
    { url: absoluteUrl("/nieuws/"), lastModified: sorted[0].datePublished },
    ...newsArticles.map((article) => ({
      url: absoluteUrl(`/nieuws/${article.slug}/`),
      lastModified: article.datePublished
    })),
    ...usedCategories().map((category) => ({
      url: absoluteUrl(`/nieuws/categorie/${category.slug}/`),
      lastModified: sorted.find((article) => article.category === category.slug)?.datePublished
    }))
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...sitemapRoutes.map((route) => ({ url: absoluteUrl(route.path), lastModified: route.lastModified })),
    ...newsRoutes()
  ];
}

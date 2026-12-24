import type { Metadata } from "next";
import { aiLandingPages } from "@/content/ai-landing-pages";
import { integrationPages, integrationPath } from "@/content/integrations";
import { toolPath, tools } from "@/content/tools";
import { absoluteUrl, defaultImage, lastModified, siteName } from "@/schemas/seo";

export type SeoRoute = {
  path: string; // altijd met trailing slash
  title: string;
  description: string;
  lastModified: string;
  indexable?: boolean; // false = noindex en niet in de sitemap
};

const landingSeo: Record<string, { title: string; description: string }> = {
  "ai-koppelen-aan-bedrijfssoftware": {
    title: "AI koppelen aan bedrijfssoftware via API en MCP | MagisData",
    description:
      "AI koppelen aan je e-mail, CRM, facturatie en projecttools? Lees hoe het werkt via API en MCP, wat er kan en wat het kost. Pilot vanaf €1.495 excl. btw."
  },
  "ai-offerte-assistent": {
    title: "AI Offerte-assistent: van aanvraag naar conceptofferte",
    description:
      "Van spraakmemo of klantaanvraag naar een conceptofferte in je eigen huisstijl en met je eigen tarieven. Jij controleert en verstuurt. Vanaf €1.495 excl. btw."
  },
  "ai-automatisering-mkb": {
    title: "AI-automatisering voor het MKB: aanpak en kosten | MagisData",
    description:
      "AI-automatisering voor MKB-bedrijven van 3 tot 40 medewerkers: welke processen geschikt zijn, hoe je klein begint en wat het kost. Op je bestaande software."
  }
};

export const seoRoutes: SeoRoute[] = [
  {
    path: "/",
    title: "AI-systemen op je bestaande software | MagisData",
    description:
      "MagisData bouwt één AI-systeem op je e-mail, CRM en facturatie dat offertes, aanvragen en opvolging voorbereidt. Voor MKB-bedrijven, vanaf €1.495 excl. btw.",
    lastModified
  },
  {
    path: "/diensten/",
    title: "AI-systemen voor het MKB: aanbod en prijzen | MagisData",
    description:
      "Bekijk het aanbod: AI-Systeem Implementatie vanaf €1.495, Volledige AI-Uitrol vanaf €2.495 en de AI-Werkplek Praktijkcursus voor €495. Prijzen excl. btw.",
    lastModified
  },
  {
    path: "/demo/",
    title: "Live demo: zie een AI-systeem voor je werken | MagisData",
    description:
      "Kies een klantmail of spraakmemo en zie de conceptofferte, de acties in je software en de opvolgmail ontstaan. Gratis live demo, zonder account of gesprek.",
    lastModified
  },
  ...aiLandingPages.map((page) => ({
    path: `/${page.slug}/`,
    ...landingSeo[page.slug],
    lastModified
  })),
  {
    path: "/koppelingen/",
    title: "AI koppelen aan Outlook, Moneybird, HubSpot en meer",
    description:
      "Kies de programma's die je gebruikt en zie direct welke AI-workflows mogelijk worden. Van Outlook en Exact Online tot HubSpot, Pipedrive en Teamleader.",
    lastModified
  },
  ...integrationPages.map((item) => ({
    path: integrationPath(item.id),
    title: item.page.seoTitle,
    description: item.page.seoDescription,
    lastModified
  })),
  {
    path: "/gratis-tools/",
    title: "Gratis AI-tools voor het MKB, zonder account | MagisData",
    description:
      "Probeer een offerte-demo, een radar voor open offertes, een klantdossier en AI-spelregels voor je team. Gratis, zonder account en alles blijft in je browser.",
    lastModified
  },
  ...tools.map((tool) => ({ path: toolPath(tool.slug), title: tool.seoTitle, description: tool.seoDescription, lastModified })),
  {
    path: "/over-ons/",
    title: "Over MagisData: AI-systemen die in je werk passen",
    description:
      "MagisData is de AI-studio van Daniël Magis in Voorschoten. We koppelen AI aan bestaande bedrijfssoftware voor MKB-bedrijven en bureaus in heel Nederland.",
    lastModified
  },
  {
    path: "/contact/",
    title: "Gratis AI-Systeem Demo van 15 minuten | MagisData",
    description:
      "Vraag een vrijblijvende AI-Systeem Demo van 15 minuten aan. We bekijken je software en laten zien welk terugkerend werk AI voor je kan voorbereiden.",
    lastModified
  },
  {
    path: "/privacybeleid/",
    title: "Privacybeleid | MagisData",
    description: "Lees hoe MagisData omgaat met persoonsgegevens, contactaanvragen, analytics en privacy op de website.",
    lastModified
  },
  {
    path: "/algemene-voorwaarden/",
    title: "Algemene voorwaarden | MagisData",
    description: "Lees de algemene voorwaarden voor samenwerking met MagisData rond AI-systemen, koppelingen, beheer en training.",
    lastModified
  },
  {
    path: "/bedankt/",
    title: "Bedankt voor je bericht | MagisData",
    description: "Bedankt voor je bericht aan MagisData. We reageren meestal binnen een werkdag.",
    lastModified,
    indexable: false
  }
];

export const sitemapRoutes = seoRoutes.filter((route) => route.indexable !== false);

type PageMetadata = {
  path: string;
  title: string;
  description: string;
  indexable?: boolean;
  image?: { url: string; alt: string };
  article?: { publishedTime: string; author: string };
};

// Eén plek voor canonical, og:url en deelafbeelding, zodat een pagina nooit die van de homepage erft.
export function buildMetadata({ path, title, description, indexable = true, image, article }: PageMetadata): Metadata {
  const url = absoluteUrl(path);
  const images = [image ?? { url: defaultImage, width: 1200, height: 630, alt: "MagisData: AI-systemen op je bestaande software" }];
  const shared = { locale: "nl_NL", url, siteName, title, description, images };

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: {
      index: indexable,
      follow: true,
      googleBot: { index: indexable, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 }
    },
    openGraph: article
      ? { type: "article", ...shared, publishedTime: article.publishedTime, authors: [article.author] }
      : { type: "website", ...shared },
    twitter: { card: "summary_large_image", title, description, images: images.map((item) => item.url) }
  };
}

export function getSeoRoute(path: string) {
  return seoRoutes.find((route) => route.path === (path.endsWith("/") ? path : `${path}/`));
}

export function metadataForPath(path: string): Metadata {
  const route = getSeoRoute(path);
  return route ? buildMetadata(route) : { robots: { index: false, follow: false } };
}

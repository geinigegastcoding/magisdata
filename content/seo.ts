import type { Metadata } from "next";
import { landingPages } from "@/content/landing-pages";
import { caseStudies } from "@/content/pages";
import { currentStatus } from "@/content/status";
import { absoluteUrl, defaultImage, lastModified, siteName } from "@/schemas/seo";
import { articles } from "@/content/articles";

export type SeoRoute = {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  priority: number;
  changeFrequency: "weekly" | "monthly";
  lastModified: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  indexable?: boolean;
};

const coreSeoRoutes: SeoRoute[] = [
  {
    path: "/",
    title: "AI-systemen die handwerk uit je bedrijf halen | MagisData",
    description: "MagisData bouwt AI-systemen en data-pipelines die terugkerend werk overnemen, zoals leveranciersprijslijsten en orders voor groothandels.",
    keywords: ["AI-systemen voor ondernemers", "prijslijst verwerken groothandel", "orderinvoer automatiseren", "AI-audit", "data-pipeline"],
    priority: 1,
    changeFrequency: "weekly",
    lastModified,
    image: "/assets/magisdata-hero.png",
    imageWidth: 1672,
    imageHeight: 941
  },
  {
    path: "/diensten",
    title: "Diensten: prijslijst-pipeline en AI-systemen | MagisData",
    description: "Van de prijslijst- en orderpipeline voor groothandels tot AI-systemen voor e-mail, leads en rapportages. Bekijk wat MagisData bouwt en hoe je start.",
    keywords: ["prijslijst-pipeline", "AI-systemen laten bouwen", "orderinvoer automatiseren", "AI-audit", "AI voor groothandel"],
    priority: 0.9,
    changeFrequency: "monthly",
    lastModified
  },
  {
    path: "/prijslijst-pipeline",
    title: "Leveranciersprijslijst PDF naar Exact, AFAS of Excel | MagisData",
    description: "Zet rommelige PDF-prijslijsten en inkooporders om naar één schoon importbestand, met marge-alerts. Pilot €950 excl. btw, live binnen 5 werkdagen.",
    keywords: ["leveranciers prijslijst PDF naar Excel", "prijslijst importeren Exact Online", "prijslijst importeren AFAS", "prijslijst importeren SnelStart", "inkooporder PDF verwerken", "prijsstijging inkoop groothandel"],
    priority: 0.95,
    changeFrequency: "weekly",
    lastModified
  },
  {
    path: "/webontwikkeling",
    title: "Website laten maken voor SEO, vertrouwen en meer aanvragen",
    description: "Laat een snelle, professionele website maken die je aanbod duidelijk uitlegt, vertrouwen opbouwt en bezoekers helpt de stap naar een aanvraag te zetten.",
    keywords: ["website laten maken", "professionele website laten maken", "webbureau Nederland", "SEO website laten maken", "website voor ondernemers"],
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified
  },
  {
    path: "/seo-diensten",
    title: "SEO diensten voor betere vindbaarheid in Google en AI",
    description: "Praktische SEO diensten voor ondernemers die beter gevonden willen worden met sterke pagina's, content, techniek en lokale SEO.",
    keywords: ["SEO diensten", "SEO bureau Nederland", "zoekmachine optimalisatie", "lokale SEO", "SEO specialist"],
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified
  },
  {
    path: "/geo-optimalisatie",
    title: "GEO optimalisatie voor AI-zoekmachines en AI-vindbaarheid",
    description: "GEO optimalisatie maakt je website duidelijker, citeerbaarder en beter te begrijpen voor AI-zoekmachines en generatieve antwoorden.",
    keywords: ["GEO optimalisatie", "generative engine optimization", "AI zoekmachines", "AI vindbaarheid", "AI SEO"],
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified
  },
  {
    path: "/aeo-optimalisatie",
    title: "AEO optimalisatie voor AI Overviews en duidelijke antwoorden",
    description: "AEO optimalisatie helpt je website klantvragen direct beantwoorden voor bezoekers, Google, AI Overviews en AI-assistenten.",
    keywords: ["AEO optimalisatie", "answer engine optimization", "AI Overviews optimalisatie", "FAQ optimalisatie", "AI antwoorden"],
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified
  },
  {
    path: "/strategisch-advies",
    title: "Strategisch online advies voor website, SEO en groei",
    description: "Krijg helder strategisch advies over je website, SEO, content en online groei. In gewone taal, met een duidelijke volgorde van wat eerst komt.",
    keywords: ["strategisch online advies", "website advies", "SEO strategie", "online groei advies"],
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified
  },
  {
    path: "/over-ons",
    title: "Over MagisData | AI begrijpelijk en werkbaar maken",
    description: "MagisData is de studio van Daniel Magis. We maken AI en data-pipelines praktisch voor ondernemers: eerst begrijpen, dan bouwen, daarna zelf verder kunnen.",
    keywords: ["MagisData", "Daniel Magis", "AI-studio Nederland", "AI voor ondernemers"],
    priority: 0.65,
    changeFrequency: "monthly",
    lastModified
  },
  {
    path: "/contact",
    title: "Plan een AI-scan of gratis proefconversie | MagisData",
    description: "Vertel welk werk steeds terugkomt en plan een AI-scan, of vraag een gratis proefconversie aan van één leveranciersprijslijst in PDF.",
    keywords: ["contact MagisData", "AI-scan", "gratis proefconversie prijslijst", "prijslijst PDF omzetten"],
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified
  },
  {
    path: "/roi-calculator",
    title: "Website ROI Calculator | Bereken website rendement | MagisData",
    description: "Gebruik onze gratis Website ROI calculator om snel het verwachte rendement van een nieuwe website of websitepakket te berekenen.",
    keywords: ["website ROI calculator", "rendement website berekenen", "kosten website terugverdienen", "website investering"],
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified
  },
  {
    path: "/inzichten",
    title: "Inzichten & Kennisbank over SEO en Websites | MagisData",
    description: "Praktische artikelen en antwoorden over websites, vindbaarheid en online groei, geschreven voor ondernemers die zonder jargon verder willen.",
    keywords: ["SEO kennisbank", "website artikelen", "lokale SEO tips", "inzichten MagisData"],
    priority: 0.8,
    changeFrequency: "weekly",
    lastModified
  },
  {
    path: "/status",
    title: "Status en bereikbaarheid | MagisData",
    description: "Bekijk of MagisData op dit moment bereikbaar is, hoe snel je antwoord krijgt en hoe je contact opneemt voor een vrijblijvend eerste gesprek.",
    keywords: ["MagisData status", "MagisData bereikbaar", "contact MagisData"],
    priority: 0.35,
    changeFrequency: "monthly",
    lastModified: currentStatus.updatedAt
  }
];

const caseStudySeoRoutes: SeoRoute[] = [
  {
    path: "/cases",
    title: "Webdesign portfolio voor bedrijven en platforms | MagisData",
    description: "Bekijk het webdesign portfolio van MagisData met projecten, ontwerpkeuzes en lessen over structuur, SEO, AEO, GEO en gebruikservaring.",
    keywords: ["webdesign portfolio", "website ontwerp voorbeelden", "portfolio webdesign", "SEO webdesign", "MagisData portfolio"],
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-06-28"
  },
  ...caseStudies.map((caseStudy) => ({
    path: `/cases/${caseStudy.slug}`,
    title: caseStudy.metaTitle,
    description: caseStudy.summary,
    keywords: [caseStudy.title, caseStudy.sector, caseStudy.focus, "webdesign portfolio", "MagisData portfolio"],
    priority: 0.65,
    changeFrequency: "monthly" as const,
    lastModified: caseStudy.dateModified,
    image: caseStudy.image,
    imageWidth: caseStudy.imageWidth,
    imageHeight: caseStudy.imageHeight
  }))
];

export const seoRoutes: SeoRoute[] = [
  ...coreSeoRoutes,
  ...caseStudySeoRoutes,
  ...landingPages.map((page) => ({
    path: `/${page.slug}`,
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: page.keywords,
    priority: page.kind === "legal" || page.kind === "thanks" ? 0.35 : page.kind === "location" ? 0.72 : 0.78,
    changeFrequency: "monthly" as const,
    lastModified: page.dateModified ?? lastModified,
    indexable: page.kind !== "thanks"
  })),
  ...articles.map((article) => ({
    path: `/inzichten/${article.slug}`,
    title: article.metaTitle,
    description: article.metaDescription,
    keywords: article.keywords,
    priority: 0.70,
    changeFrequency: "monthly" as const,
    lastModified: article.dateModified ?? article.datePublished,
    image: article.image
  }))
];

// Oude webdesign- en SEO-pagina's: bereikbaar, maar noindex en niet in de sitemap.
// Keuze per pagina: docs/noindex-keuzes-2027.md
const retiredPaths = new Set([
  "/webontwikkeling",
  "/seo-diensten",
  "/geo-optimalisatie",
  "/aeo-optimalisatie",
  "/lokale-seo",
  "/seo-bureau-leiden",
  "/website-onderhoud",
  "/online-marketing-bureau",
  "/roi-calculator",
  "/cases"
]);

const isIndexable = (route: Pick<SeoRoute, "path" | "indexable">) => route.indexable !== false && !retiredPaths.has(route.path);

export const sitemapRoutes = seoRoutes.filter(isIndexable);

export function getSeoRoute(path: string) {
  return seoRoutes.find((route) => route.path === path);
}

export function metadataForPath(path: string): Metadata {
  const route = getSeoRoute(path);

  if (!route) {
    return {
      robots: {
        index: false,
        follow: false
      }
    };
  }

  return metadataForRoute(route);
}

export function metadataForRoute(route: Pick<SeoRoute, "path" | "title" | "description"> & Partial<SeoRoute>): Metadata {
  const routeUrl = absoluteUrl(route.path);
  const index = isIndexable(route);

  return {
    title: {
      absolute: route.title
    },
    description: route.description,
    keywords: route.keywords,
    alternates: {
      canonical: routeUrl,
      languages: {
        "nl-NL": routeUrl,
        "x-default": routeUrl
      }
    },
    robots: {
      index,
      follow: true,
      googleBot: {
        index,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1
      }
    },
    openGraph: {
      type: "website",
      locale: "nl_NL",
      url: routeUrl,
      siteName,
      title: route.title,
      description: route.description,
      images: [
        {
          url: route.image ? absoluteUrl(route.image) : defaultImage,
          width: route.imageWidth ?? 1200,
          height: route.imageHeight ?? 630,
          alt: route.image ? route.title : "MagisData: AI-systemen en data-pipelines"
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: route.title,
      description: route.description,
      images: [route.image ? absoluteUrl(route.image) : defaultImage]
    }
  };
}

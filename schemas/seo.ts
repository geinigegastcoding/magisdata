import type { PageContent } from "@/content/pages";
import { packages, type OfferPackage } from "@/content/offer";

export const siteUrl = "https://magisdata.nl";
export const siteName = "MagisData";
export const siteEmail = "contact@magisdata.nl";
export const sitePhone = "+31 6 42280029";
export const sitePhoneHref = "tel:+31642280029";
export const defaultImage = `${siteUrl}/assets/og-magisdata.png`;
export const logoImage = `${siteUrl}/assets/logo-magisdata.png`;
export const lastModified = "2026-12-24";
export const founderName = "Daniël Magis";
export const founderLinkedIn = "https://www.linkedin.com/in/daniel-magis-4088262bb/";
export const magisdataTikTok = "https://www.tiktok.com/@magisdata";
export const magisdataInstagram = "https://www.instagram.com/magisdata_web/";

export function absoluteUrl(path: string) {
  if (path.startsWith("http")) {
    return path;
  }

  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

const knowsAbout = [
  "AI-automatisering",
  "AI-systemen voor het MKB",
  "Model Context Protocol (MCP)",
  "API-koppelingen",
  "AI-offerte-assistent",
  "AI-geletterdheid"
];

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: siteName,
    url: `${siteUrl}/`,
    description:
      "Nederlands AI-systemenbedrijf dat één samenwerkend AI-systeem bouwt op de bestaande software van MKB-bedrijven.",
    logo: { "@type": "ImageObject", url: logoImage, width: 512, height: 512 },
    telephone: sitePhone,
    email: siteEmail,
    sameAs: [
      magisdataTikTok,
      magisdataInstagram,
      founderLinkedIn
    ],
    founder: {
      "@id": `${siteUrl}/#founder`
    },
    areaServed: { "@type": "Country", name: "Nederland" },
    knowsAbout
  };
}

export function personSchema() {
  return {
    "@type": "Person",
    "@id": `${siteUrl}/#founder`,
    name: founderName,
    alternateName: "Daniel Magis",
    url: absoluteUrl("/over-ons/"),
    jobTitle: "Oprichter van MagisData",
    worksFor: {
      "@id": `${siteUrl}/#organization`
    },
    sameAs: [
      founderLinkedIn,
      magisdataTikTok,
      magisdataInstagram
    ],
    knowsAbout
  };
}

// "vanaf"-prijzen krijgen een minPrice, vaste prijzen een gewone prijs.
export function packageOffer(item: OfferPackage, service?: object) {
  return {
    "@type": "Offer",
    name: item.name,
    description: item.summary,
    url: absoluteUrl("/diensten/#prijzen"),
    ...(item.from ? {} : { price: item.priceEuro, priceCurrency: "EUR" }),
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "EUR",
      valueAddedTaxIncluded: false,
      ...(item.from ? { minPrice: item.priceEuro } : { price: item.priceEuro })
    },
    ...(service ? {} : { itemOffered: { "@id": absoluteUrl(`/diensten/#dienst-${item.id}`) } })
  };
}

export function aiServiceSchema(service: {
  id: string;
  name: string;
  description: string;
  path: string;
  offer: OfferPackage;
}) {
  return {
    "@type": "Service",
    "@id": service.id,
    name: service.name,
    description: service.description,
    serviceType: "AI-systeem implementatie",
    url: absoluteUrl(service.path),
    areaServed: { "@type": "Country", name: "Nederland" },
    audience: { "@type": "BusinessAudience", name: "MKB-bedrijven en bureaus van 3 tot 40 medewerkers" },
    provider: { "@id": `${siteUrl}/#organization` },
    offers: packageOffer(service.offer, service)
  };
}

export function packageServiceSchemas() {
  return packages.map((item) =>
    aiServiceSchema({
      id: absoluteUrl(`/diensten/#dienst-${item.id}`),
      name: item.name,
      description: `${item.summary} ${item.features.join(". ")}.`,
      path: "/diensten/",
      offer: item
    })
  );
}

export function newsArticleSchema(article: {
  path: string;
  title: string;
  summary: string;
  datePublished: string;
  image?: string;
}) {
  return {
    "@type": "BlogPosting",
    "@id": `${absoluteUrl(article.path)}#article`,
    headline: article.title,
    description: article.summary,
    image: article.image ? absoluteUrl(article.image) : defaultImage,
    datePublished: article.datePublished,
    dateModified: article.datePublished,
    inLanguage: "nl-NL",
    author: { "@id": `${siteUrl}/#founder` },
    publisher: { "@id": `${siteUrl}/#organization` },
    mainEntityOfPage: absoluteUrl(article.path)
  };
}

export function professionalServiceSchema() {
  return {
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#professionalservice`,
    name: siteName,
    url: `${siteUrl}/`,
    description:
      "AI-systemen, koppelingen en training voor Nederlandse MKB-bedrijven en bureaus van 3 tot 40 medewerkers.",
    parentOrganization: { "@id": `${siteUrl}/#organization` },
    image: defaultImage,
    logo: logoImage,
    telephone: sitePhone,
    email: siteEmail,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Suze Groenwegerf 25",
      postalCode: "2253 RZ",
      addressLocality: "Voorschoten",
      addressRegion: "Zuid-Holland",
      addressCountry: "NL"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 52.1287,
      longitude: 4.4447
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        opens: "09:00",
        closes: "18:00"
      }
    ],
    sameAs: [
      "https://share.google/fPu1P47PQzUwG210Z",
      founderLinkedIn,
      magisdataTikTok,
      magisdataInstagram
    ],
    areaServed: { "@type": "Country", name: "Nederland" },
    priceRange: "€495 - €2.495+",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI-systemen van MagisData",
      itemListElement: packages.map((item) => packageOffer(item))
    }
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: siteName,
    url: `${siteUrl}/`,
    inLanguage: "nl-NL",
    publisher: {
      "@id": `${siteUrl}/#organization`
    }
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

export function webPageSchema(page: {
  path: string;
  name: string;
  description: string;
  primaryImage?: string;
}) {
  return {
    "@type": "WebPage",
    "@id": `${absoluteUrl(page.path)}#webpage`,
    url: absoluteUrl(page.path),
    name: page.name,
    description: page.description,
    inLanguage: "nl-NL",
    isPartOf: {
      "@id": `${siteUrl}/#website`
    },
    publisher: {
      "@id": `${siteUrl}/#organization`
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: page.primaryImage ?? defaultImage
    }
  };
}

export function faqSchema(faqs: PageContent["faqs"], path: string) {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}

export function serviceSchema(content: PageContent, path: string) {
  const cityServiceAreas = new Set(["Leiden", "Voorschoten", "Den Haag", "Rotterdam"]);
  const areaServed =
    content.serviceArea && cityServiceAreas.has(content.serviceArea)
      ? {
          "@type": "City",
          name: content.serviceArea
        }
      : content.serviceArea ?? "Nederland";

  return {
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name: content.title,
    description: content.description,
    serviceType: content.eyebrow,
    areaServed,
    provider: {
      "@id": `${siteUrl}/#organization`
    },
    url: absoluteUrl(path)
  };
}


export function caseStudySchema(caseStudy: {
  title: string;
  summary: string;
  slug: string;
  image: string;
  sector: string;
  focus: string;
  datePublished: string;
  dateModified: string;
}) {
  const path = `/cases/${caseStudy.slug}/`;

  return {
    "@type": "Article",
    "@id": `${absoluteUrl(path)}#case-study`,
    headline: caseStudy.title,
    description: caseStudy.summary,
    image: absoluteUrl(caseStudy.image),
    datePublished: caseStudy.datePublished,
    dateModified: caseStudy.dateModified,
    inLanguage: "nl-NL",
    articleSection: "Ontwerpportfolio",
    genre: "Webdesign ontwerp",
    about: [
      {
        "@type": "Thing",
        name: caseStudy.sector
      },
      {
        "@type": "Thing",
        name: caseStudy.focus
      }
    ],
    author: {
      "@id": `${siteUrl}/#founder`
    },
    publisher: {
      "@id": `${siteUrl}/#organization`
    },
    mainEntityOfPage: absoluteUrl(path)
  };
}

export function collectionPageSchema(page: {
  path: string;
  name: string;
  description: string;
  items: { name: string; path: string }[];
}) {
  return {
    "@type": "CollectionPage",
    "@id": `${absoluteUrl(page.path)}#collection`,
    name: page.name,
    description: page.description,
    url: absoluteUrl(page.path),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: page.items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: absoluteUrl(item.path)
      }))
    }
  };
}

export function graphSchema(nodes: object[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes
  };
}

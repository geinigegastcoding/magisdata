import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import { JsonLd } from "@/components/json-ld";
import { ConsentManager } from "@/components/consent-manager";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { defaultImage, graphSchema, organizationSchema, personSchema, professionalServiceSchema, websiteSchema } from "@/schemas/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://magisdata.nl"),
  applicationName: "MagisData",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/assets/logo-magisdata.png", type: "image/png" }]
  },
  title: {
    default: "MagisData | AI-systemen voor het MKB",
    template: "%s | MagisData"
  },
  description:
    "MagisData bouwt één samenwerkend AI-systeem op de bestaande software van MKB-bedrijven en bureaus.",
  // Bewust zonder og:url: elke pagina zet zijn eigen URL via buildMetadata (content/seo.ts).
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: "MagisData",
    images: [{ url: defaultImage, width: 1200, height: 630, alt: "MagisData: AI-systemen op je bestaande software" }]
  },
  twitter: { card: "summary_large_image", images: [defaultImage] },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F3F5FF"
};

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  preload: false
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" data-scroll-behavior="smooth" className={inter.variable}>
      <body>
        <Script id="consent-default" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('consent', 'default', {
              analytics_storage: 'denied',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied'
            });
          `}
        </Script>
        <GoogleAnalytics gaId="G-H6G8TMGDWY" />
        <JsonLd data={graphSchema([organizationSchema(), personSchema(), professionalServiceSchema(), websiteSchema()])} />
        <SiteHeader />
        {children}
        <SiteFooter />
        <ConsentManager />
      </body>
    </html>
  );
}

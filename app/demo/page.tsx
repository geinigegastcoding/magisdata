import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { FaqSection, FinalCta } from "@/components/site-sections";
import { SystemDemo } from "@/components/tools/system-demo";
import type { Faq } from "@/content/offer";
import { getSeoRoute, metadataForPath } from "@/content/seo";
import { breadcrumbSchema, faqSchema, freeToolSchema, graphSchema, webPageSchema } from "@/schemas/seo";
import "@/app/tools.css";

const path = "/demo/";
export const metadata = metadataForPath(path);

const faqs: Faq[] = [
  {
    question: "Draait er echte AI in deze demo?",
    answer:
      "Nee. De demo herkent diensten, aantallen en namen met vaste regels, zodat je tekst je browser niet verlaat. In een echt systeem leest een AI-model de aanvraag. Dat begrijpt ook vrije zinnen, spraakmemo’s en bijlagen."
  },
  {
    question: "Stuurt het systeem zelf mails naar mijn klanten?",
    answer:
      "Nee, zo richten wij het standaard in: alles komt als concept klaar te staan. Jij leest het na, past het aan en verstuurt het zelf."
  },
  {
    question: "Werkt dit ook met mijn eigen software en tarieven?",
    answer:
      "Dat is het uitgangspunt. We sluiten het systeem aan op je eigen e-mail, CRM en boekhouding en gebruiken je eigen tarieflijst en huisstijl. In een scan van 15 minuten kijken we wat er met jouw programma’s kan."
  }
];

export default function DemoPage() {
  const seo = getSeoRoute(path)!;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Live demo", path }];

  return (
    <main className="tool-page">
      <JsonLd
        data={graphSchema([
          webPageSchema({ path, name: seo.title, description: seo.description }),
          breadcrumbSchema(crumbs),
          freeToolSchema({ path, name: "Live demo", description: seo.description }),
          faqSchema(faqs, path)
        ])}
      />
      <section className="tool-section">
        <Breadcrumbs items={crumbs} />
        <div className="container">
          <header className="tool-header">
            <h1>Zie het systeem voor je werken.</h1>
            <p>Van aanvraag tot opvolging. Kies een voorbeeld en druk op start.</p>
          </header>
          <SystemDemo />
        </div>
      </section>
      <FaqSection faqs={faqs} title="Goed om te weten." />
      <div className="bg-white">
        <nav aria-label="Lees ook" className="container section-links is-row">
          <Link className="text-link" href="/gratis-tools/offerte-demo/">Reken met je eigen tarieven <ArrowRight aria-hidden="true" size={17} /></Link>
          <Link className="text-link" href="/koppelingen/">Bekijk alle koppelingen <ArrowRight aria-hidden="true" size={17} /></Link>
          <Link className="text-link" href="/ai-offerte-assistent/">Zo werkt de AI Offerte-assistent <ArrowRight aria-hidden="true" size={17} /></Link>
        </nav>
      </div>
      <FinalCta label="Plan een gratis 15-min scan" location="live-demo-slot" title="Wil je dit op jouw eigen software en tarieflijst?" />
    </main>
  );
}

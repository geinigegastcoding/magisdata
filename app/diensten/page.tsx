import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { ScrollObserver } from "@/components/scroll-observer";
import { DemoLink, FaqSection, FinalCta, PricingSection } from "@/components/site-sections";
import { Orbit } from "@/components/visuals";
import type { Faq } from "@/content/offer";
import { getSeoRoute, metadataForPath } from "@/content/seo";
import { breadcrumbSchema, faqSchema, graphSchema, packageServiceSchemas, webPageSchema } from "@/schemas/seo";

export const metadata = metadataForPath("/diensten/");

const faqs: Faq[] = [
  {
    question: "Wat is het verschil tussen de pilot en de volledige uitrol?",
    answer:
      "De pilot koppelt 2–3 kernsystemen en levert één werkende workflow op, binnen 5–10 werkdagen. De volledige uitrol koppelt alle systemen waar je team mee werkt en bevat 5–10 workflows, een bedrijfskennisbank en een AI-spelregelsdocument."
  },
  {
    question: "Kan ik na een pilot uitbreiden?",
    answer:
      "Ja. De koppelingen en instellingen uit de pilot blijven de basis. Tijdens de afronding bespreken we wat de workflow in de praktijk oplevert en welke volgende stap daarbij past. Je krijgt daarvoor een apart voorstel."
  },
  {
    question: "Wat houdt het optionele beheer in?",
    answer:
      "Met beheer vanaf €195 per maand houden we de koppelingen en workflows werkend en passen we ze aan als je software of werkwijze verandert. De precieze afspraken staan in het voorstel. Zonder beheer kun je losse aanpassingen aanvragen."
  },
  {
    question: "Welke kosten komen er naast de prijs van MagisData bij?",
    answer:
      "Je betaalt zelf de abonnementen van je software en van het gekozen AI-platform. Welke dat zijn en wat ze ongeveer kosten, bespreken we voordat je akkoord geeft."
  },
  {
    question: "Hoe schrijf ik me in voor de praktijkcursus?",
    answer:
      "Via het contactformulier. Kies bij het onderwerp voor de AI-Werkplek Praktijkcursus. Je ontvangt daarna informatie over de inhoud en de start, en pas na je bevestiging is de inschrijving definitief. De cursus kost €495 excl. btw."
  }
];

export default function ServicesPage() {
  const seo = getSeoRoute("/diensten/")!;
  const schema = graphSchema([
    webPageSchema({ path: "/diensten/", name: seo.title, description: seo.description }),
    breadcrumbSchema([{ name: "Home", path: "/" }, { name: "AI-systemen", path: "/diensten/" }]),
    ...packageServiceSchemas(),
    faqSchema(faqs, "/diensten/")
  ]);

  return (
    <main>
      <JsonLd data={schema} />
      <ScrollObserver />
      <section className="bg-blue-soft">
        <div className="container orbit-grid services-hero">
          <div>
            <p className="section-kicker">AI-systemen en prijzen</p>
            <h1>Eén AI-systeem op je eigen software.</h1>
            <p>AI bereidt offertes, opvolging en dossiers voor. Jij beslist.</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <DemoLink location="diensten-hero">Plan een gratis demo</DemoLink>
              <Link className="text-link" href="/#rekenen">Bereken je tijdsbesparing <ArrowRight aria-hidden="true" size={17} /></Link>
            </div>
          </div>
          <Orbit variant="work" />
        </div>
      </section>

      <PricingSection />

      <FaqSection
        faqs={faqs}
        title="Vragen over het aanbod."
      />
      <FinalCta location="diensten-slot" title="Begin bij werk dat je elke week opnieuw doet." />
    </main>
  );
}

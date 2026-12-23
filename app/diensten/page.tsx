import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { ScrollObserver } from "@/components/scroll-observer";
import { DemoLink, FaqSection, FinalCta, PricingSection } from "@/components/site-sections";
import type { Faq } from "@/content/offer";
import { getSeoRoute, metadataForPath } from "@/content/seo";
import { breadcrumbSchema, faqSchema, graphSchema, packageServiceSchemas, webPageSchema } from "@/schemas/seo";

export const metadata = metadataForPath("/diensten/");

const choices = [
  {
    title: "Je wilt eerst zien of het werkt",
    text: "Kies de AI-Systeem Implementatie. We koppelen 2–3 systemen en bouwen één workflow, bijvoorbeeld voor offertes en intake.",
    href: "/ai-offerte-assistent/",
    link: "Bekijk de Offerte-assistent"
  },
  {
    title: "Je hele team moet ermee werken",
    text: "Kies de Volledige AI-Uitrol, met meer systemen, een kennisbank, vaste tone-of-voice en duidelijke spelregels.",
    href: "/ai-automatisering-mkb/",
    link: "Lees over AI in het MKB"
  },
  {
    title: "Je wilt het zelf leren",
    text: "Kies de AI-Werkplek Praktijkcursus. Je leert met je team hoe je AI op je eigen processen inzet.",
    href: "/contact/#cursus",
    link: "Vraag inschrijving aan"
  }
];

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
      <section className="bg-blue-soft py-20 md:py-32">
        <div className="container grid gap-12 lg:grid-cols-[1fr_0.72fr] lg:items-end">
          <div>
            <p className="section-kicker">AI-systemen en prijzen</p>
            <h1 className="mt-5 max-w-4xl text-balance text-[3.2rem] font-medium leading-[0.94] tracking-[-0.08em] text-navy sm:text-[5.5rem]">Eén AI-systeem op de software die je al hebt.</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted">
              Je e-mail, agenda, CRM, facturatie en projecttools gaan samenwerken. AI bereidt offertes, opvolging en
              dossiers voor, jij controleert en beslist.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <DemoLink location="diensten-hero">Plan een gratis demo</DemoLink>
              <Link className="button-secondary" href="/#rekenen">Bereken je tijdsbesparing</Link>
            </div>
          </div>
          <p className="border-l border-blue/40 pl-6 text-sm leading-7 text-muted">
            Voor Nederlandse MKB-bedrijven en bureaus van 3 tot 40 medewerkers. Je weet vooraf wat we bouwen, welke
            systemen we koppelen en wat het kost.
          </p>
        </div>
      </section>

      <PricingSection />

      <section className="ai-section comparison-section">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">Welke past bij jou?</p>
            <h2>Kies de kleinste stap die je verder helpt.</h2>
          </div>
          <div className="process-grid" data-scroll-reveal>
            {choices.map((choice, index) => (
              <article key={choice.title}>
                <span>0{index + 1}</span>
                <h3>{choice.title}</h3>
                <p>{choice.text}</p>
                <Link className="text-link" href={choice.href}>{choice.link} <ArrowRight aria-hidden="true" size={17} /></Link>
              </article>
            ))}
          </div>
          <div className="section-links">
            <Link className="text-link" href="/ai-koppelen-aan-bedrijfssoftware/">Welke software kun je koppelen? <ArrowRight aria-hidden="true" size={17} /></Link>
          </div>
        </div>
      </section>

      <FaqSection
        faqs={faqs}
        intro="Prijzen, uitbreiden en beheer. Andere vragen beantwoorden we graag tijdens de demo."
        title="Vragen over het aanbod."
      />
      <FinalCta location="diensten-slot" title="Begin bij werk dat je elke week opnieuw doet." />
    </main>
  );
}

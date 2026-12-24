import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText, FolderOpen, Gauge, Send } from "lucide-react";
import { AiCalculator } from "@/components/ai-calculator";
import { ScrollObserver } from "@/components/scroll-observer";
import { DemoLink, FaqSection, FinalCta, PricingSection, StepList, TileGrid } from "@/components/site-sections";
import { ToolTiles } from "@/components/tools/tool-tiles";
import { OfferDemo, Orbit } from "@/components/visuals";
import { getPackage, homepageFaqs } from "@/content/offer";

const work = [
  { icon: FileText, title: "Offertes", text: "Van aanvraag naar concept in je huisstijl." },
  { icon: Send, title: "Opvolging", text: "Zie wat openstaat, met bericht klaar." },
  { icon: FolderOpen, title: "Klantdossiers", text: "Kort op een rij voordat je belt." },
  { icon: Gauge, title: "Administratie", text: "Minder overtypen, sneller overzicht." }
];

const steps = [
  { title: "Demo", text: "15 minuten, gratis." },
  { title: "Pilot", text: "Eerste workflow in 5–10 werkdagen." },
  { title: "Uitbreiden", text: "Alleen als het bevalt." }
];

export function AiHomepage() {
  return (
    <main>
      <ScrollObserver />
      <section className="center-hero-preview ai-live-hero" id="top">
        <Image
          alt="Blauw-wit beeld van een klassiek standbeeld in een cirkelbaan, symbool voor helder denken en nieuwe systemen"
          className="center-hero-preview-image"
          fill
          priority
          sizes="100vw"
          src="/assets/magisdata-hero.webp"
        />
        <div aria-hidden="true" className="center-hero-preview-overlay" />
        <div className="center-hero-content reveal-up">
          <p className="eyebrow">AI-systemen voor het MKB</p>
          <h1>Haal terugkerend werk uit je bedrijf met AI.</h1>
          <p>
            Eén AI-systeem op je eigen e-mail, CRM en facturatie.
            Geen nieuwe software, wel minder typewerk.
          </p>
          <div className="center-hero-actions">
            <DemoLink location="hero">Gratis demo van 15 minuten</DemoLink>
            <a className="button-secondary focus-ring" href="#rekenen">
              Bereken je tijdsbesparing <ArrowRight aria-hidden="true" size={17} />
            </a>
          </div>
          <div className="hero-tools center-hero-tools" aria-label="Voorbeelden van AI-platforms waarmee we werken">
            <span className="hero-tools-label">Onder meer met</span>
            <span className="tool-chip tool-chip-claude"><span className="tool-chip-logo"><img alt="" aria-hidden="true" src="/assets/logos/anthropic.svg" /></span>Claude</span>
            <span className="tool-chip tool-chip-openai"><span className="tool-chip-logo"><img alt="" aria-hidden="true" src="/assets/logos/openai.svg" /></span>OpenAI</span>
            <span className="tool-chip tool-chip-gemini"><span className="tool-chip-logo"><img alt="" aria-hidden="true" src="/assets/logos/gemini.svg" /></span>Gemini</span>
            <span className="tool-chip tool-chip-cloud"><span className="tool-chip-logo"><img alt="" aria-hidden="true" src="/assets/logos/googlecloud.svg" /></span>Google Cloud</span>
          </div>
        </div>
      </section>

      <section className="ai-section demo-section" id="offerte-assistent">
        <div className="container">
          <div className="section-heading is-centered">
            <p className="section-kicker">AI Offerte- &amp; Intake-Assistent</p>
            <h2>Van spraakmemo naar conceptofferte in 60 seconden.</h2>
          </div>
          <OfferDemo />
          <p className="section-more">
            <Link className="button-primary focus-ring" data-track-cta="home-offerte-demo" href="/gratis-tools/offerte-demo/">
              Probeer het met je eigen aanvraag <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <Link className="text-link" href="/ai-offerte-assistent/">
              Zo werkt de assistent <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </p>
        </div>
      </section>

      <section className="ai-section orbit-section" id="systemen">
        <div className="container orbit-grid">
          <Orbit variant="software" />
          <div data-scroll-reveal>
            <p className="section-kicker">Wat we bouwen</p>
            <h2>Je eigen software. Nu met AI erin.</h2>
            <p>AI bereidt het werk voor in de programma’s die je al kent. Jij houdt het laatste woord.</p>
            <Link className="text-link" href="/koppelingen/">
              Kies je eigen software <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
        <div className="container">
          <TileGrid items={work} />
          <p className="section-more">
            <Link className="text-link" href="/ai-automatisering-mkb/">
              AI-automatisering voor het MKB <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <Link className="text-link" href="/ai-koppelen-aan-bedrijfssoftware/">
              Zo werkt AI koppelen <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </p>
        </div>
      </section>

      <section className="ai-section calculator-section" id="rekenen">
        <div className="container" data-scroll-reveal>
          <AiCalculator pilotPrice={getPackage("pilot").priceEuro} />
        </div>
      </section>

      <PricingSection />

      <section className="ai-section tools-section" id="gratis-tools">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">Gratis tools</p>
            <h2>Probeer het eerst zelf.</h2>
          </div>
          <ToolTiles compact />
        </div>
      </section>

      <section className="ai-section steps-section" id="werkwijze">
        <div className="container">
          <div className="section-heading is-centered">
            <p className="section-kicker">Zo begin je</p>
            <h2>In drie stappen aan de slag.</h2>
          </div>
          <StepList items={steps} />
        </div>
      </section>

      <FaqSection faqs={homepageFaqs} title="Goed om te weten." />
      <FinalCta location="home-slot" title="Welk werk wil jij niet meer zelf typen?" />
    </main>
  );
}

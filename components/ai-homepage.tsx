import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  FolderOpen,
  Gauge,
  Network,
  ScanLine,
  Users,
  Workflow
} from "lucide-react";
import { AiCalculator } from "@/components/ai-calculator";
import { ScrollObserver } from "@/components/scroll-observer";
import { DemoLink, FaqSection, FinalCta, PricingSection, WorkflowCard } from "@/components/site-sections";
import { getPackage, homepageFaqs } from "@/content/offer";

const systems = [
  {
    number: "01",
    label: "Aanvraag → conceptofferte",
    title: "Offertes en intake",
    text:
      "Een e-mail, formulier of spraakmemo wordt een samenvatting met open vragen en een conceptofferte in je eigen huisstijl.",
    outcome: "Een concept dat je controleert in plaats van zelf typt",
    icon: FileText
  },
  {
    number: "02",
    label: "Openstaand → opvolging",
    title: "Opvolging van deals en offertes",
    text:
      "Het systeem ziet welke offertes en deals blijven liggen en zet per klant een persoonlijk opvolgbericht klaar.",
    outcome: "Een vaste opvolglijst zonder extra dashboard",
    icon: Network
  },
  {
    number: "03",
    label: "Dossier → briefing",
    title: "Klantdossiers samengevat",
    text:
      "Mails, notities, afspraken en eerdere offertes staan kort op een rij voordat je belt, langsgaat of overdraagt.",
    outcome: "Iedereen in het team kent de stand van zaken",
    icon: FolderOpen
  },
  {
    number: "04",
    label: "Losse data → overzicht",
    title: "Administratie en rapportage",
    text:
      "Gegevens uit documenten en systemen komen in één overzicht, met een markering bij alles wat aandacht vraagt.",
    outcome: "Minder overtypen en sneller een besluit",
    icon: Gauge
  }
];

const landingLinks = [
  { href: "/ai-koppelen-aan-bedrijfssoftware/", label: "Zo koppelen we AI aan je software" },
  { href: "/ai-offerte-assistent/", label: "Bekijk de AI Offerte-assistent" },
  { href: "/ai-automatisering-mkb/", label: "Lees over AI-automatisering in het MKB" }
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
            Je hoeft geen nieuwe software te leren. MagisData bouwt één AI-systeem op je bestaande e-mail,
            agenda, CRM en facturatie, dat offertes, aanvragen, opvolging en administratie voor je voorbereidt.
          </p>
          <div className="center-hero-actions">
            <DemoLink location="hero">Gratis demo van 15 minuten</DemoLink>
            <a className="text-link" href="#rekenen">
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

      <section className="ai-section ai-statement" id="werkwijze">
        <div className="container statement-grid" data-scroll-reveal>
          <p className="section-kicker">Het uitgangspunt</p>
          <div>
            <h2>AI moet niet naast je werk staan. Het moet erin zitten.</h2>
            <p>
              Met een losse chatbot kopieer je alles zelf heen en weer. Wij koppelen AI via beveiligde API- en
              MCP-koppelingen aan de programma’s die je team al gebruikt. Het systeem haalt de context op,
              bereidt het werk voor en legt het ter controle bij jou neer.
            </p>
            <Link className="text-link" href="/ai-koppelen-aan-bedrijfssoftware/">
              Lees hoe een koppeling werkt <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
          <WorkflowCard
            footer="Je houdt zelf de regie"
            items={[
              { title: "Aanvraag komt binnen", text: "E-mail, formulier of spraakmemo" },
              { title: "AI bereidt voor", text: "Klanthistorie, tarieven en concept" },
              { title: "Jij beslist", text: "Controleren, aanpassen, versturen" }
            ]}
            title="AI in je workflow"
          />
        </div>
      </section>

      <section className="ai-section brain-section" id="offerte-assistent">
        <div className="container brain-grid" data-scroll-reveal>
          <div aria-label="Voorbeeld van een conceptofferte met fictieve gegevens" className="brain-preview" role="img">
            <div className="brain-window-bar"><span /><span /><span /><small>Voorbeeld / conceptofferte</small></div>
            <div className="brain-window-body">
              <div className="brain-sidebar">
                <span>Aanvraag</span>
                <span className="sidebar-active">Concept</span>
                <span>Tarieven</span>
                <span>Opvolging</span>
              </div>
              <div className="brain-content">
                <div className="brain-content-top">
                  <p className="system-label">Uit spraakmemo</p>
                  <span className="brain-date">Wacht op jouw akkoord</span>
                </div>
                <p className="brain-title">Vervangen groepenkast en 6 extra stopcontacten</p>
                <div className="offer-lines">
                  <div><span>Werkzaamheden</span><strong>Uit memo</strong></div>
                  <div><span>Materiaal en uren</span><strong>Uit prijslijst</strong></div>
                  <div className="is-open"><span>Gewenste startdatum</span><strong>Nog navragen</strong></div>
                </div>
                <div className="brain-tags"><span>Eigen huisstijl</span><span>Eigen tarieven</span><span>1 open vraag</span></div>
              </div>
            </div>
          </div>
          <div className="brain-copy">
            <p className="section-kicker">AI Offerte- &amp; Intake-Assistent</p>
            <h2>Van spraakmemo naar conceptofferte in 60 seconden.</h2>
            <p>
              Spreek na een klantbezoek in wat er moet gebeuren, of stuur de aanvraag door. De assistent
              zoekt de klant en tarieven op en zet een offerte klaar in je eigen huisstijl.
            </p>
            <ul className="check-list">
              {[
                "Werkt met je eigen prijslijst, sjablonen en voorwaarden",
                "Laat zien welke informatie nog ontbreekt",
                "Verstuurt niets zonder jouw goedkeuring"
              ].map((item) => <li key={item}><Check aria-hidden="true" size={17} /> {item}</li>)}
            </ul>
            <Link className="text-link" href="/ai-offerte-assistent/">
              Bekijk hoe de assistent werkt <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="ai-section systems-section" id="systemen">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <p className="section-kicker">Wat het systeem overneemt</p>
              <h2>Handwerk eruit. Aandacht terug.</h2>
            </div>
            <p>
              Je begint met één workflow. Elke volgende gebruikt dezelfde koppelingen en kennis, zodat
              het één systeem blijft in plaats van een verzameling losse tools.
            </p>
          </div>
          <div className="systems-list">
            {systems.map((system) => {
              const Icon = system.icon;
              return (
                <article className="system-row" data-scroll-reveal key={system.number}>
                  <div className="system-number">{system.number}</div>
                  <div className="system-icon"><Icon aria-hidden="true" size={21} /></div>
                  <div className="system-copy">
                    <p className="system-label">{system.label}</p>
                    <h3>{system.title}</h3>
                    <p>{system.text}</p>
                  </div>
                  <div className="system-outcome">
                    <span>Wat je krijgt</span>
                    <strong>{system.outcome}</strong>
                  </div>
                </article>
              );
            })}
          </div>
          <nav aria-label="Meer over onze AI-systemen" className="section-links">
            {landingLinks.map((link) => (
              <Link className="text-link" href={link.href} key={link.href}>
                {link.label} <ArrowRight aria-hidden="true" size={17} />
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="ai-section calculator-section" id="rekenen">
        <div className="container" data-scroll-reveal>
          <AiCalculator pilotPrice={getPackage("pilot").priceEuro} />
        </div>
      </section>

      <PricingSection />

      <section className="ai-section process-section">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">Zo werken we samen</p>
            <h2>Van eerste gesprek naar een systeem dat draait.</h2>
          </div>
          <div className="process-grid" data-scroll-reveal>
            <article><span>01</span><ScanLine aria-hidden="true" size={22} /><h3>Demo en scan</h3><p>In 15 minuten bekijken we je software en het werk dat elke week terugkomt.</p></article>
            <article><span>02</span><Workflow aria-hidden="true" size={22} /><h3>Pilot bouwen</h3><p>We koppelen 2–3 systemen en testen de eerste workflow met je eigen aanvragen.</p></article>
            <article><span>03</span><Users aria-hidden="true" size={22} /><h3>Team meenemen</h3><p>Je team leert wat het systeem doet en waar de controle zit. Daarna kun je uitbreiden.</p></article>
          </div>
        </div>
      </section>

      <section className="ai-section comparison-section" id="vergelijking">
        <div className="container comparison-grid" data-scroll-reveal>
          <div>
            <p className="section-kicker">Een andere route</p>
            <h2>Eén systeem in plaats van nog een losse tool.</h2>
            <p>
              Voor Nederlandse bedrijven en bureaus van 3 tot 40 medewerkers: zakelijke dienstverleners,
              makelaars, adviesbureaus en bouw-, installatie- en technische bedrijven.
            </p>
            <Link className="button-secondary" href="/diensten/">Vergelijk de mogelijkheden <ArrowUpRight aria-hidden="true" size={17} /></Link>
          </div>
          <div aria-label="Vergelijking van manieren om met AI te werken" className="comparison-table" role="table">
            <div className="comparison-head" role="row"><span role="columnheader">Route</span><span role="columnheader">Wat het in de praktijk betekent</span></div>
            <div className="comparison-row" role="row"><strong role="rowheader">Losse chatbot</strong><span role="cell">Je levert elke keer zelf de context aan en kopieert het antwoord terug.</span></div>
            <div className="comparison-row" role="row"><strong role="rowheader">Nieuw softwarepakket</strong><span role="cell">Je team moet overstappen, gegevens verhuizen en opnieuw leren werken.</span></div>
            <div className="comparison-row is-highlight" role="row"><strong role="rowheader">MagisData</strong><span role="cell">Eén AI-systeem op de software die je al hebt, ingericht op je eigen werkwijze.</span></div>
          </div>
        </div>
      </section>

      <FaqSection
        faqs={homepageFaqs}
        intro="Staat je vraag er niet bij? Neem hem mee naar de demo, dan bekijken we hem voor jouw situatie."
        title="Wat ondernemers willen weten."
      />

      <FinalCta location="home-slot" title="Welk werk wil jij volgende maand niet meer zelf typen?" />
    </main>
  );
}

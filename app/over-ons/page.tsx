import { JsonLd } from "@/components/json-ld";
import { DemoLink, FinalCta, StepList } from "@/components/site-sections";
import { getSeoRoute, metadataForPath } from "@/content/seo";
import { breadcrumbSchema, graphSchema, webPageSchema } from "@/schemas/seo";

export const metadata = metadataForPath("/over-ons/");

// Feiten van Daniël zelf (december 2026). Leeftijd en jaren lopen op: ook in content/seo.ts en public/llms.txt bijwerken.
const facts = [
  { term: "Rond mijn 10e", text: "Mijn eerste websites en software gebouwd." },
  { term: "3,5+ jaar", text: "Intensief bezig met AI." },
  { term: "Nu, 15 jaar", text: "Dagelijks AI-systemen aan het bouwen." },
  { term: "Podcast", text: "Maker van Morgen Begint Nu, een Nederlandse podcast over AI." }
];

const benefits = [
  { name: "Direct contact", text: "Je praat met de bouwer, niet met een accountmanager." },
  { name: "Kennis van nu", text: "Ik werk elke dag zelf met AI en weet wat in de praktijk werkt." },
  { name: "Klein beginnen", text: "Eerst één workflow die werkt. Daarna pas meer." },
  { name: "Eerlijk antwoord", text: "Kan iets niet met jouw software, dan hoor je dat vooraf." }
];

const control = [
  { title: "Klaargezet", text: "AI maakt het concept." },
  { title: "Nagekeken", text: "Jij leest en past aan." },
  { title: "Verstuurd", text: "Pas na jouw akkoord." }
];

export default function AboutPage() {
  const seo = getSeoRoute("/over-ons/")!;
  const schema = graphSchema([
    { ...webPageSchema({ path: "/over-ons/", name: seo.title, description: seo.description }), "@type": "AboutPage" },
    breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Over ons", path: "/over-ons/" }])
  ]);

  return (
    <main>
      <JsonLd data={schema} />
      <section className="bg-blue-soft">
        <div className="container split-grid services-hero">
          <div>
            <p className="section-kicker">Over MagisData</p>
            <h1>Je praat met wie het bouwt.</h1>
            <p>Ik ben Daniël Magis, 15 jaar, uit Voorschoten. Ik bouw AI-systemen op de software die je bedrijf al gebruikt.</p>
            <div className="mt-8"><DemoLink location="over-ons-hero">Maak kennis in 15 minuten</DemoLink></div>
          </div>
          <dl className="about-facts" data-scroll-reveal>
            {facts.map((fact) => <div key={fact.term}><dt>{fact.term}</dt><dd>{fact.text}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="ai-section comparison-section">
        <div className="container comparison-grid" data-scroll-reveal>
          <h2>Geen duur bureau. Wel korte lijnen.</h2>
          <div aria-label="Wat je van MagisData krijgt" className="comparison-table" role="table">
            <div className="comparison-head" role="row"><span role="columnheader">Wat je krijgt</span><span role="columnheader">In de praktijk</span></div>
            {benefits.map((row, index) => (
              <div className={index === 0 ? "comparison-row is-highlight" : "comparison-row"} key={row.name} role="row">
                <strong role="rowheader">{row.name}</strong>
                <span role="cell">{row.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ai-section steps-section">
        <div className="container">
          <div className="section-heading is-centered">
            <p className="section-kicker">Jij houdt de regie</p>
            <h2>Niets gaat de deur uit zonder jou.</h2>
          </div>
          <StepList items={control} />
        </div>
      </section>

      <FinalCta location="over-ons-slot" title="Vertel me waar je nu op vastloopt." />
    </main>
  );
}

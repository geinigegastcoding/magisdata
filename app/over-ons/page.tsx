import { Compass, Network, SquareStack, UserRound } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { ScrollObserver } from "@/components/scroll-observer";
import { DemoLink, FinalCta, StepList, TileGrid } from "@/components/site-sections";
import { Orbit } from "@/components/visuals";
import { getSeoRoute, metadataForPath } from "@/content/seo";
import { breadcrumbSchema, graphSchema, webPageSchema } from "@/schemas/seo";

export const metadata = metadataForPath("/over-ons/");

const principles = [
  { icon: Compass, title: "Eerst je werk", text: "Dan pas de techniek." },
  { icon: Network, title: "Eén systeem", text: "In plaats van tien losse AI-tools." },
  { icon: UserRound, title: "Eén contactpersoon", text: "Je spreekt met wie het bouwt." },
  { icon: SquareStack, title: "Van jou", text: "Je kunt later zelf verder bouwen." }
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
    breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Over MagisData", path: "/over-ons/" }])
  ]);

  return (
    <main>
      <JsonLd data={schema} />
      <ScrollObserver />
      <section className="bg-blue-soft">
        <div className="container orbit-grid services-hero">
          <div>
            <p className="section-kicker">Over MagisData</p>
            <h1>AI begrijpelijk maken. En bruikbaar.</h1>
            <p>MagisData is de AI-studio van Daniël Magis uit Voorschoten. We bouwen AI-systemen op de software die MKB-bedrijven al gebruiken.</p>
            <div className="mt-8"><DemoLink location="over-ons-hero">Maak kennis in 15 minuten</DemoLink></div>
          </div>
          <Orbit variant="software" />
        </div>
      </section>

      <section className="ai-section tiles-section">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">Zo werken we</p>
            <h2>Rust in plaats van nog meer tools.</h2>
          </div>
          <TileGrid items={principles} />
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

      <FinalCta location="over-ons-slot" title="Vertel waar je nu nog op vastloopt." />
    </main>
  );
}

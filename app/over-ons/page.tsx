import Link from "next/link";
import { ArrowUpRight, Check, Compass, Network, SquareStack } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { getSeoRoute, metadataForPath } from "@/content/seo";
import { breadcrumbSchema, graphSchema, webPageSchema } from "@/schemas/seo";

export const metadata = metadataForPath("/over-ons/");

const principles = [
  { icon: Compass, title: "Eerst begrijpen", text: "We beginnen bij je bedrijf, je software en het werk dat elke week terugkomt. Daarna pas kiezen we de techniek." },
  { icon: Network, title: "Systemen boven losse prompts", text: "Een prompt kan handig zijn. Een systeem maakt duidelijk wat er binnenkomt, wat AI doet en waar jij controleert." },
  { icon: SquareStack, title: "Zelf kunnen uitbreiden", text: "We maken de logica zichtbaar, zodat je later zelf skills, bronnen en nieuwe workflows kunt toevoegen." }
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
      <section className="bg-blue-soft py-20 md:py-32"><div className="container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-blue">Over MagisData</p><h1 className="mt-5 max-w-4xl text-balance text-[3.4rem] font-medium leading-[0.94] tracking-[-0.08em] text-navy sm:text-[5.5rem]">AI begrijpelijk maken. En bruikbaar.</h1></div><div className="max-w-xl"><p className="text-lg leading-8 text-muted">MagisData is de AI-studio van Daniël Magis uit Voorschoten. We bouwen één samenwerkend AI-systeem op de software die een bedrijf al gebruikt, voor MKB-bedrijven en bureaus van 3 tot 40 medewerkers.</p><p className="mt-5 text-sm leading-7 text-muted">Je hebt direct contact met de persoon die het systeem bouwt. Na de oplevering weet je team wat het systeem doet, waar de controle zit en hoe je het uitbreidt.</p></div></div></section>
      <section className="py-20 md:py-32"><div className="container"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-blue">Waar we in geloven</p><h2 className="mt-4 text-4xl font-medium leading-none tracking-[-0.07em] text-navy md:text-6xl">Rust is een voordeel als de techniek complex wordt.</h2></div><div className="mt-14 grid gap-10 border-t border-line-strong pt-8 md:grid-cols-3">{principles.map(({ icon: Icon, ...principle }) => <article className="grid gap-4" key={principle.title}><Icon aria-hidden="true" className="text-blue" size={24} /><h3 className="text-2xl font-medium tracking-[-0.05em] text-navy">{principle.title}</h3><p className="text-sm leading-7 text-muted">{principle.text}</p></article>)}</div></div></section>
      <section className="border-y border-line bg-blue-soft py-20 md:py-28"><div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-blue">Waar je op kunt rekenen</p><h2 className="mt-4 max-w-xl text-4xl font-medium leading-none tracking-[-0.07em] text-navy md:text-6xl">Je houdt de regie.</h2></div><div className="grid gap-4">{["Je weet waarom een systeem iets doet.", "Je ziet waar menselijke controle nodig blijft.", "Je kunt de werkwijze later zelf verder bouwen.", "Je krijgt geen belofte die niet te testen is."].map((item) => <div className="flex items-start gap-3 border-b border-line py-4 text-sm font-semibold text-navy" key={item}><Check aria-hidden="true" className="mt-0.5 shrink-0 text-blue" size={17} />{item}</div>)}</div></div></section>
      <section className="py-20 md:py-28"><div className="container flex flex-col justify-between gap-8 border-t border-line-strong pt-8 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-blue">Volgende stap</p><h2 className="mt-4 max-w-2xl text-4xl font-medium leading-none tracking-[-0.07em] text-navy md:text-6xl">Vertel waar je nu nog op vastloopt.</h2></div><Link className="inline-flex shrink-0 items-center gap-2 bg-blue px-5 py-3.5 text-sm font-bold text-white" href="/contact/">Plan een gratis demo <ArrowUpRight aria-hidden="true" size={17} /></Link></div></section>
    </main>
  );
}

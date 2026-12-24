import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Ban, Eye, FilePenLine, Inbox, UserCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { ScrollObserver } from "@/components/scroll-observer";
import { DemoLink, FaqSection, FinalCta } from "@/components/site-sections";
import { checkedOn, integrationPages, integrationPath } from "@/content/integrations";
import { metadataForPath } from "@/content/seo";
import { breadcrumbSchema, faqSchema, graphSchema, webPageSchema } from "@/schemas/seo";
import "@/app/tools.css";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => integrationPages.map((item) => ({ slug: item.id }));

export async function generateMetadata({ params }: PageProps) {
  return metadataForPath(integrationPath((await params).slug));
}

const dateFormat = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function IntegrationPage({ params }: PageProps) {
  const { slug } = await params;
  const item = integrationPages.find((entry) => entry.id === slug);
  if (!item) notFound();

  const { page } = item;
  const path = integrationPath(item.id);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Koppelingen", path: "/koppelingen/" }, { name: item.name, path }];
  const columns = [
    { icon: Eye, title: "AI leest", items: page.reads },
    { icon: FilePenLine, title: "AI zet klaar", items: page.prepares },
    { icon: Ban, title: "Goed om te weten", items: page.limits }
  ];
  const related = integrationPages.filter((entry) => entry.id !== item.id && entry.category !== item.category).slice(0, 3);

  return (
    <main>
      <JsonLd
        data={graphSchema([
          { ...webPageSchema({ path, name: page.seoTitle, description: page.seoDescription }), citation: page.sources.map((source) => source.url) },
          breadcrumbSchema(crumbs),
          faqSchema(page.faqs, path)
        ])}
      />
      <ScrollObserver />
      <section className="tool-section integration-hero">
        <Breadcrumbs items={crumbs} />
        <div className="container">
          <div className="integration-title">
            <p className="section-kicker">{item.route === "mcp" ? "Koppeling via eigen MCP" : "Koppeling via de API"}</p>
            <h1>{page.title}</h1>
            <p>{page.lede}</p>
            <DemoLink location={`koppeling-${item.id}`}>Zie het in een gratis demo</DemoLink>
          </div>
          <ol className="flow" data-scroll-reveal>
            {page.flow.map((step, index) => (
              <li key={step}>
                <span aria-hidden="true">{index === 1 ? <b>M</b> : index === 0 ? <Inbox size={24} strokeWidth={1.7} /> : <UserCheck size={24} strokeWidth={1.7} />}</span>
                <strong>{step}</strong>
                <small>{["Er komt iets binnen", "AI bereidt voor", "Jij keurt goed"][index]}</small>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ai-section tiles-section">
        <div className="container">
          <div className="answer-block" data-scroll-reveal>
            <h2>Hoe koppel je AI aan {item.name}?</h2>
            <p>{page.answer}</p>
          </div>
          <div className="capability-grid" data-scroll-reveal>
            {columns.map(({ icon: ColumnIcon, ...column }) => (
              <article key={column.title}>
                <h3><ColumnIcon aria-hidden="true" size={20} strokeWidth={1.7} /> {column.title}</h3>
                <ul>{column.items.map((entry) => <li key={entry}>{entry}</li>)}</ul>
              </article>
            ))}
          </div>
          <p className="integration-sources">
            Gecontroleerd op <time dateTime={checkedOn}>{dateFormat.format(new Date(checkedOn))}</time>. Bronnen:{" "}
            {page.sources.map((source, index) => (
              <span key={source.url}>{index ? ", " : ""}<a href={source.url} rel="noopener" target="_blank">{source.label}</a></span>
            ))}
            . MagisData is onafhankelijk en geen partner van {item.name}.
          </p>
        </div>
      </section>

      <FaqSection faqs={page.faqs} title={`Vragen over ${item.name}.`} />
      <div className="bg-white">
        <nav aria-label="Andere koppelingen" className="container section-links is-row">
          <Link className="text-link" href="/koppelingen/">Alle koppelingen <ArrowRight aria-hidden="true" size={17} /></Link>
          {related.map((entry) => <Link className="text-link" href={integrationPath(entry.id)} key={entry.id}>{entry.name} <ArrowRight aria-hidden="true" size={17} /></Link>)}
        </nav>
      </div>
      <FinalCta location={`koppeling-${item.id}-slot`} title={`Werkt jouw team met ${item.name}?`} />
    </main>
  );
}

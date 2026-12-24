import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { FaqSection, FinalCta } from "@/components/site-sections";
import { WorkflowShowcase } from "@/components/workflow-showcase";
import { integrationPages, integrationPath, integrations } from "@/content/integrations";
import type { Faq } from "@/content/offer";
import { getSeoRoute, metadataForPath } from "@/content/seo";
import { breadcrumbSchema, collectionPageSchema, faqSchema, graphSchema } from "@/schemas/seo";
import "@/app/tools.css";

const path = "/koppelingen/";
export const metadata = metadataForPath(path);

const faqs: Faq[] = [
  {
    question: "Mijn programma staat er niet bij. Kan het dan niet?",
    answer:
      "Vaak wel. Heeft je software een API, een export of een gedeelde map, dan is er meestal een route. In de gratis demo zoeken we dat uit en je hoort het ook eerlijk als het niet kan."
  },
  {
    question: "Wat is het verschil tussen ‘eigen MCP’ en ‘via API’?",
    answer:
      "Bij ‘eigen MCP’ biedt de maker zelf een ingang voor AI-assistenten aan. Bij ‘via API’ bouwen wij de laag ertussen, op de officiële technische ingang van het pakket. Allebei werken ze met rechten die jij bepaalt."
  },
  {
    question: "Is MagisData partner van deze softwaremakers?",
    answer:
      "Nee, we zijn onafhankelijk. De merknamen zijn van de makers zelf. Wat een koppeling kan, staat in hun documentatie. Die hebben we op 24 december 2026 gecontroleerd en kan daarna veranderen."
  }
];

export default function IntegrationsPage() {
  const seo = getSeoRoute(path)!;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Koppelingen", path }];
  const others = integrations.filter((item) => !item.page);

  return (
    <main className="tool-page">
      <JsonLd
        data={graphSchema([
          collectionPageSchema({
            path,
            name: seo.title,
            description: seo.description,
            items: integrationPages.map((item) => ({ name: `AI koppelen aan ${item.name}`, path: integrationPath(item.id) }))
          }),
          breadcrumbSchema(crumbs),
          faqSchema(faqs, path)
        ])}
      />
      <section className="tool-section">
        <Breadcrumbs items={crumbs} />
        <div className="container">
          <header className="tool-header">
            <h1>Zo werkt AI in jouw software.</h1>
            <p>Je programma’s blijven staan. AI zet het werk klaar, jij keurt goed.</p>
          </header>
          <WorkflowShowcase />
        </div>
      </section>

      <section className="ai-section tiles-section">
        <div className="container">
          <div className="section-heading"><h2>Per programma uitgelegd.</h2></div>
          <ul className="integration-list">
            {integrationPages.map((item) => (
              <li key={item.id}>
                <Link className="focus-ring" href={integrationPath(item.id)}>
                  <strong>{item.name}</strong>
                  <span>{item.route === "mcp" ? "Eigen MCP" : "Via API"}</span>
                  <ArrowUpRight aria-hidden="true" size={18} />
                </Link>
              </li>
            ))}
          </ul>
          <p className="integration-more">Ook te koppelen: {others.map((item) => item.name).join(", ")}.</p>
          <Link className="text-link mt-6" href="/ai-koppelen-aan-bedrijfssoftware/">Hoe koppelen werkt <ArrowRight aria-hidden="true" size={17} /></Link>
        </div>
      </section>
      <FaqSection faqs={faqs} title="Vragen over koppelingen." />
      <FinalCta location="koppelingen-slot" title="Staat jouw software ertussen?" />
    </main>
  );
}

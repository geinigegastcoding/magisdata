import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { ScrollObserver } from "@/components/scroll-observer";
import { FinalCta } from "@/components/site-sections";
import { ToolTiles } from "@/components/tools/tool-tiles";
import { Orbit } from "@/components/visuals";
import { getSeoRoute, metadataForPath } from "@/content/seo";
import { toolPath, tools } from "@/content/tools";
import { breadcrumbSchema, collectionPageSchema, graphSchema } from "@/schemas/seo";
import "@/app/tools.css";

const path = "/gratis-tools/";
export const metadata: Metadata = metadataForPath(path);

export default function ToolsPage() {
  const seo = getSeoRoute(path)!;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Gratis tools", path }];

  return (
    <main>
      <JsonLd
        data={graphSchema([
          collectionPageSchema({
            path,
            name: seo.title,
            description: seo.description,
            items: [...tools.map((tool) => ({ name: tool.name, path: toolPath(tool.slug) })), { name: "Koppelingen", path: "/koppelingen/" }]
          }),
          breadcrumbSchema(crumbs)
        ])}
      />
      <ScrollObserver />
      <section className="bg-blue-soft">
        <Breadcrumbs items={crumbs} />
        <div className="container orbit-grid services-hero">
          <div>
            <p className="section-kicker">Gratis tools</p>
            <h1>Eerst proberen. Dan pas praten.</h1>
            <p>Geen account en geen e-mailadres nodig. Wat je invult, blijft in je browser.</p>
          </div>
          <Orbit variant="tools" />
        </div>
      </section>
      <section className="ai-section tiles-section">
        <div className="container"><ToolTiles /></div>
      </section>
      <FinalCta location="tools-slot" title="Benieuwd wat het met je eigen software doet?" />
    </main>
  );
}

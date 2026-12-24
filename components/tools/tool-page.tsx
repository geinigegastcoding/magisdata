import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { FaqSection, FinalCta } from "@/components/site-sections";
import { getTool, toolPath, tools } from "@/content/tools";
import { breadcrumbSchema, faqSchema, freeToolSchema, graphSchema, webPageSchema } from "@/schemas/seo";
import "@/app/tools.css";

export function ToolPage({ slug, children }: { slug: string; children: ReactNode }) {
  const tool = getTool(slug);
  const path = toolPath(slug);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Gratis tools", path: "/gratis-tools/" },
    { name: tool.name, path }
  ];

  return (
    <main className="tool-page">
      <JsonLd
        data={graphSchema([
          webPageSchema({ path, name: tool.seoTitle, description: tool.seoDescription }),
          breadcrumbSchema(crumbs),
          freeToolSchema({ path, name: tool.name, description: tool.seoDescription }),
          faqSchema(tool.faqs, path)
        ])}
      />
      <section className="tool-section">
        <div className="no-print"><Breadcrumbs items={crumbs} /></div>
        <div className="container">
          <header className="tool-header no-print">
            <h1>{tool.title}</h1>
            <p>{tool.lede}</p>
          </header>
          {children}
        </div>
      </section>
      <FaqSection faqs={tool.faqs} title="Goed om te weten." />
      <div className="bg-white">
        <nav aria-label="Lees ook" className="container section-links is-row">
          <Link className="text-link" href={tool.next.href}>{tool.next.label} <ArrowRight aria-hidden="true" size={17} /></Link>
          {tools.filter((item) => item.slug !== slug).map((item) => (
            <Link className="text-link" href={toolPath(item.slug)} key={item.slug}>{item.name} <ArrowRight aria-hidden="true" size={17} /></Link>
          ))}
        </nav>
      </div>
      <FinalCta location={`tool-${slug}-slot`} title="Dit, maar dan met je eigen software?" />
    </main>
  );
}

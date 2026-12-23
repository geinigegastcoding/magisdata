import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, FileText, FolderOpen, Gauge, Network } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { ScrollObserver } from "@/components/scroll-observer";
import { DemoLink, FaqSection, FinalCta, WorkflowCard } from "@/components/site-sections";
import { aiLandingPages, getAiLandingPage } from "@/content/ai-landing-pages";
import { getPackage, priceLabel } from "@/content/offer";
import { getSeoRoute, metadataForPath } from "@/content/seo";
import { absoluteUrl, aiServiceSchema, breadcrumbSchema, faqSchema, graphSchema, webPageSchema } from "@/schemas/seo";

const rowIcons = [FileText, Network, FolderOpen, Gauge];

export function aiLandingMetadata(slug: string): Metadata {
  return metadataForPath(`/${slug}/`);
}

export function AiLandingRoute({ slug }: { slug: string }) {
  const page = getAiLandingPage(slug);
  if (!page) notFound();

  const path = `/${page.slug}/`;
  const seo = getSeoRoute(path)!;
  const offer = getPackage(page.packageId);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "AI-systemen", path: "/diensten/" },
    { name: page.navLabel, path }
  ];
  const schema = graphSchema([
    webPageSchema({ path, name: seo.title, description: seo.description }),
    breadcrumbSchema(crumbs),
    aiServiceSchema({
      id: absoluteUrl(`${path}#service`),
      name: page.serviceName,
      description: page.answer.paragraphs[0],
      path,
      offer
    }),
    faqSchema(page.faqs, path)
  ]);

  return (
    <main>
      <JsonLd data={schema} />
      <ScrollObserver />
      <section className="center-hero-preview ai-live-hero landing-hero">
        <Image
          alt=""
          className="center-hero-preview-image"
          fill
          priority
          sizes="100vw"
          src="/assets/magisdata-hero.webp"
        />
        <div aria-hidden="true" className="center-hero-preview-overlay" />
        <div className="center-hero-content reveal-up">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p>{page.lede}</p>
          <div className="center-hero-actions">
            <DemoLink location={`${page.slug}-hero`}>Gratis demo van 15 minuten</DemoLink>
            <Link className="text-link" href="/diensten/#prijzen">
              Bekijk de prijzen <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <div className="landing-crumbs"><Breadcrumbs items={crumbs} /></div>

      <section className="ai-section ai-statement">
        <div className="container statement-grid" data-scroll-reveal>
          <p className="section-kicker">Kort antwoord</p>
          <div>
            <h2>{page.answer.question}</h2>
            {page.answer.paragraphs.map((text) => <p key={text}>{text}</p>)}
          </div>
          <WorkflowCard {...page.flow} />
        </div>
      </section>

      <section className="ai-section systems-section">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <p className="section-kicker">{page.rows.kicker}</p>
              <h2>{page.rows.title}</h2>
            </div>
            <p>{page.rows.intro}</p>
          </div>
          <div className="systems-list">
            {page.rows.items.map((row, index) => {
              const Icon = rowIcons[index % rowIcons.length];
              return (
                <article className="system-row" data-scroll-reveal key={row.title}>
                  <div className="system-number">0{index + 1}</div>
                  <div className="system-icon"><Icon aria-hidden="true" size={21} /></div>
                  <div className="system-copy">
                    <p className="system-label">{row.label}</p>
                    <h3>{row.title}</h3>
                    <p>{row.text}</p>
                  </div>
                  <div className="system-outcome">
                    <span>{page.rows.resultLabel}</span>
                    <strong>{row.outcome}</strong>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="disclaimer-line">{page.rows.note}</p>
        </div>
      </section>

      <section className="ai-section comparison-section">
        <div className="container comparison-grid" data-scroll-reveal>
          <div>
            <p className="section-kicker">{page.comparison.kicker}</p>
            <h2>{page.comparison.title}</h2>
            <p>{page.comparison.intro}</p>
          </div>
          <div aria-label={page.comparison.title} className="comparison-table" role="table">
            <div className="comparison-head" role="row">
              {page.comparison.head.map((cell) => <span key={cell} role="columnheader">{cell}</span>)}
            </div>
            {page.comparison.rows.map((row) => (
              <div className={row.highlight ? "comparison-row is-highlight" : "comparison-row"} key={row.name} role="row">
                <strong role="rowheader">{row.name}</strong>
                <span role="cell">{row.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ai-section process-section">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <p className="section-kicker">Aanpak</p>
              <h2>{page.steps.title}</h2>
            </div>
            <p>{page.steps.intro}</p>
          </div>
          <div className="process-grid" data-scroll-reveal>
            {page.steps.items.map((step, index) => (
              <article key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="ai-section comparison-section">
        <div className="container comparison-grid" data-scroll-reveal>
          <div>
            <p className="section-kicker">Kosten</p>
            <h2>{priceLabel(offer).replace(/^v/, "V")}</h2>
            <p>{offer.name}, excl. btw. {offer.summary}</p>
            <Link className="button-secondary" href="/diensten/#prijzen">
              Vergelijk alle pakketten <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
          <div>
            <ul className="check-list landing-features">
              {[...offer.features, offer.delivery, ...(offer.extra ? [offer.extra] : [])].map((item) => <li key={item}>{item}</li>)}
            </ul>
            <nav aria-label="Lees ook" className="section-links">
              {aiLandingPages.filter((item) => item.slug !== page.slug).map((item) => (
                <Link className="text-link" href={`/${item.slug}/`} key={item.slug}>
                  {item.navLabel} <ArrowRight aria-hidden="true" size={17} />
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <FaqSection
        faqs={page.faqs}
        intro="Mis je een antwoord? Stel je vraag tijdens de demo of stuur hem mee met je aanvraag."
        title={page.faqTitle}
      />
      <FinalCta location={`${page.slug}-slot`} title={page.ctaTitle} />
    </main>
  );
}

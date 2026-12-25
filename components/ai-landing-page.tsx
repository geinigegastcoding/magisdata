import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, FileText, FolderOpen, Gauge, Mail, ReceiptText, Send, Table2, Users, type LucideIcon } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FilmSection } from "@/components/film-section";
import { JsonLd } from "@/components/json-ld";
import { DemoLink, FaqSection, FinalCta, StepList, TileGrid } from "@/components/site-sections";
import { BeforeAfter, FlowCard, OfferDemo } from "@/components/visuals";
import { aiLandingPages, getAiLandingPage, type TileIcon } from "@/content/ai-landing-pages";
import { getPackage, priceLabel } from "@/content/offer";
import { getSeoRoute, metadataForPath } from "@/content/seo";
import { absoluteUrl, aiServiceSchema, breadcrumbSchema, faqSchema, graphSchema, videoSchema, webPageSchema } from "@/schemas/seo";

const tileIcons: Record<TileIcon, LucideIcon> = {
  mail: Mail,
  users: Users,
  receipt: ReceiptText,
  table: Table2,
  file: FileText,
  send: Send,
  folder: FolderOpen,
  gauge: Gauge
};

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
      description: page.answer.text,
      path,
      offer
    }),
    faqSchema(page.faqs, path),
    ...(page.visual === "offerte" ? [videoSchema(path)] : [])
  ]);

  return (
    <main>
      <JsonLd data={schema} />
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
            {page.visual === "offerte" ? (
              <Link className="button-secondary focus-ring" data-track-cta={`${page.slug}-hero-demo`} href="/demo/">
                Probeer de live demo <ArrowRight aria-hidden="true" size={17} />
              </Link>
            ) : (
              <Link className="button-secondary focus-ring" href="/diensten/#prijzen">
                Bekijk de prijzen <ArrowRight aria-hidden="true" size={17} />
              </Link>
            )}
          </div>
        </div>
      </section>

      <div className="landing-crumbs"><Breadcrumbs items={crumbs} /></div>

      {page.visual === "offerte" ? (
        <section className="ai-section demo-section">
          <div className="container">
            <div className="section-heading is-centered">
              <h2>{page.answer.question}</h2>
              <p>{page.answer.text}</p>
            </div>
            <OfferDemo />
          </div>
        </section>
      ) : (
        <section className="ai-section split-section">
          <div className="container split-grid">
            {page.visual === "work" ? <BeforeAfter /> : <FlowCard variant="software" />}
            <div data-scroll-reveal>
              <p className="section-kicker">Kort antwoord</p>
              <h2>{page.answer.question}</h2>
              <p>{page.answer.text}</p>
            </div>
          </div>
        </section>
      )}

      <section className="ai-section tiles-section">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">{page.tiles.kicker}</p>
            <h2>{page.tiles.title}</h2>
          </div>
          <TileGrid items={page.tiles.items.map((item) => ({ ...item, icon: tileIcons[item.icon] }))} />
          {page.example ? <p className="tiles-example"><strong>Fictief voorbeeld</strong> {page.example}</p> : null}
        </div>
      </section>

      {page.visual === "offerte" ? <FilmSection /> : null}

      <section className="ai-section comparison-section">
        <div className="container comparison-grid" data-scroll-reveal>
          <h2>{page.comparison.title}</h2>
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

      <section className="ai-section steps-section">
        <div className="container">
          <div className="section-heading is-centered">
            <p className="section-kicker">Aanpak</p>
            <h2>{page.steps.title}</h2>
          </div>
          <StepList items={page.steps.items} />
          <div className="price-strip" data-scroll-reveal>
            <p><strong>{priceLabel(offer)}</strong> excl. btw</p>
            <span>{offer.name}</span>
            <Link className="text-link" href="/diensten/#prijzen">
              Vergelijk de pakketten <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <FaqSection faqs={page.faqs} title={page.faqTitle} />
      <div className="bg-white">
        <nav aria-label="Lees ook" className="container section-links is-row">
          <Link className="text-link" href={page.tryLink.href}>
            {page.tryLink.label} <ArrowRight aria-hidden="true" size={17} />
          </Link>
          {aiLandingPages.filter((item) => item.slug !== page.slug).map((item) => (
            <Link className="text-link" href={`/${item.slug}/`} key={item.slug}>
              {item.navLabel} <ArrowRight aria-hidden="true" size={17} />
            </Link>
          ))}
        </nav>
      </div>
      <FinalCta location={`${page.slug}-slot`} title={page.ctaTitle} />
    </main>
  );
}

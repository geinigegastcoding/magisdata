import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { packages, priceLabel, type Faq } from "@/content/offer";

// Gedeelde secties in de stijl van de homepage, ook gebruikt op /diensten/ en de landingspagina's.

export function DemoLink({ children = "Plan een gratis demo", location }: { children?: ReactNode; location: string }) {
  return (
    <Link className="button-primary" data-track-cta={location} href="/contact/">
      {children} <ArrowUpRight aria-hidden="true" size={17} />
    </Link>
  );
}

export function WorkflowCard({
  title,
  items,
  footer
}: {
  title: string;
  items: { title: string; text: string }[];
  footer: string;
}) {
  return (
    <div className="statement-system-card" data-scroll-reveal>
      <div className="statement-card-header">
        <span>{title}</span>
        <small aria-hidden="true">01 — 0{items.length}</small>
      </div>
      <ol className="statement-flow">
        {items.map((item, index) => (
          <li className="statement-flow-step" key={item.title}>
            <span aria-hidden="true">0{index + 1}</span>
            <div><strong>{item.title}</strong><small>{item.text}</small></div>
          </li>
        ))}
      </ol>
      <div className="statement-card-footer"><span className="status-dot" /> {footer}</div>
    </div>
  );
}

export function PricingSection() {
  return (
    <section className="ai-section pricing-section" id="prijzen">
      <div className="container">
        <div className="section-heading split-heading">
          <div>
            <p className="section-kicker">Aanbod en prijzen</p>
            <h2>Drie manieren om te beginnen.</h2>
          </div>
          <p>
            We raden aan om met een pilot te beginnen. Je ziet dan eerst op je eigen aanvragen of het werkt,
            voordat het hele team ermee aan de slag gaat.
          </p>
        </div>
        <div className="pricing-grid" data-scroll-reveal>
          {packages.map((item) => (
            <article className={item.featured ? "pricing-card is-featured" : "pricing-card"} key={item.id}>
              <p className="system-label">{item.label}</p>
              <h3>{item.name}</h3>
              <p className="pricing-price">
                {item.from ? <small>vanaf</small> : null}
                <strong>{priceLabel(item).replace("vanaf ", "")}</strong>
                <span>excl. btw</span>
              </p>
              <p className="pricing-summary">{item.summary}</p>
              <ul className="check-list">
                {item.features.map((feature) => (
                  <li key={feature}><Check aria-hidden="true" size={17} /> {feature}</li>
                ))}
              </ul>
              <p className="pricing-delivery">
                {item.delivery}
                {item.extra ? <><br />{item.extra}</> : null}
              </p>
              <Link
                className={item.featured ? "button-primary" : "button-secondary"}
                data-track-cta={`prijzen-${item.id}`}
                href={`/contact/#${item.id}`}
              >
                {item.cta} <ArrowUpRight aria-hidden="true" size={17} />
              </Link>
            </article>
          ))}
        </div>
        <p className="pricing-note">
          Prijzen zijn excl. btw. Abonnementen van je eigen software en het AI-platform zijn niet inbegrepen.
        </p>
      </div>
    </section>
  );
}

export function FaqSection({ title, intro, faqs }: { title: string; intro: string; faqs: Faq[] }) {
  return (
    <section className="ai-section faq-section" id="faq">
      <div className="container faq-grid" data-scroll-reveal>
        <div className="faq-aside">
          <p className="section-kicker">Veelgestelde vragen</p>
          <h2>{title}</h2>
          <p>{intro}</p>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}<ChevronDown aria-hidden="true" size={19} /></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ title, location }: { title: string; location: string }) {
  return (
    <section className="ai-final-cta">
      <div className="container final-cta-inner" data-scroll-reveal>
        <div>
          <p className="section-kicker">Eerste stap</p>
          <h2>{title}</h2>
          <p>
            In een AI-Systeem Demo van 15 minuten bekijken we je software en het werk dat elke week terugkomt.
            De demo is gratis en vrijblijvend.
          </p>
        </div>
        <DemoLink location={location} />
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { getPackage, packages, priceLabel, type Faq } from "@/content/offer";

// Gedeelde secties in de stijl van de homepage, ook gebruikt op /diensten/ en de landingspagina's.

export function DemoLink({ children = "Plan een gratis demo", location }: { children?: ReactNode; location: string }) {
  return (
    <Link className="button-primary" data-track-cta={location} href="/contact/">
      {children} <ArrowUpRight aria-hidden="true" size={17} />
    </Link>
  );
}

export function TileGrid({ items }: { items: { icon: LucideIcon; title: string; text: string }[] }) {
  return (
    <div className="tile-grid" data-scroll-reveal>
      {items.map(({ icon: Icon, ...item }) => (
        <article key={item.title}>
          <Icon aria-hidden="true" size={26} strokeWidth={1.6} />
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}

export function StepList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="step-path" data-scroll-reveal>
      {items.map((step, index) => (
        <li key={step.title}><span aria-hidden="true">{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>
      ))}
    </ol>
  );
}

export function PricingSection() {
  return (
    <section className="ai-section pricing-section" id="prijzen">
      <div className="container">
        <div className="section-heading">
          <p className="section-kicker">Prijzen</p>
          <h2>Begin klein. Breid uit als het werkt.</h2>
          <p>
            Wil je het zelf doen? Dan is de cursus van {priceLabel(getPackage("cursus"))} je instap.
            Laat je het liever inrichten, dan begint een pilot {priceLabel(getPackage("pilot"))}.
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
          Excl. btw en excl. abonnementen op je eigen software en het AI-platform.
        </p>
      </div>
    </section>
  );
}

export function FaqSection({ title, faqs }: { title: string; faqs: Faq[] }) {
  return (
    <section className="ai-section faq-section" id="faq">
      <div className="container faq-grid" data-scroll-reveal>
        <div className="faq-aside">
          <p className="section-kicker">Veelgestelde vragen</p>
          <h2>{title}</h2>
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

export function FinalCta({ title, location, label }: { title: string; location: string; label?: string }) {
  return (
    <section className="ai-final-cta">
      <div className="container final-cta-inner" data-scroll-reveal>
        <div>
          <p className="section-kicker">Eerste stap</p>
          <h2>{title}</h2>
          <p>15 minuten, gratis en vrijblijvend.</p>
        </div>
        <DemoLink location={location}>{label}</DemoLink>
      </div>
    </section>
  );
}

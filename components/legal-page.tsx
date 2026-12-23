import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import type { privacyPolicy } from "@/content/legal";
import { getSeoRoute } from "@/content/seo";
import { breadcrumbSchema, graphSchema, webPageSchema } from "@/schemas/seo";

const dateFormat = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function LegalPage({ content, path, other }: {
  content: typeof privacyPolicy;
  path: string;
  other: { label: string; href: string };
}) {
  const seo = getSeoRoute(path)!;
  const crumbs = [{ name: "Home", path: "/" }, { name: content.title, path }];

  return (
    <main className="bg-white">
      <JsonLd data={graphSchema([webPageSchema({ path, name: seo.title, description: seo.description }), breadcrumbSchema(crumbs)])} />
      <div className="bg-blue-soft pb-14 md:pb-20">
        <Breadcrumbs items={crumbs} />
        <div className="container pt-12 md:pt-16">
          <h1 className="max-w-4xl text-balance text-[2.6rem] font-medium leading-[0.98] tracking-[-0.07em] text-navy sm:text-[4.6rem]">{content.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{content.intro}</p>
          <p className="mt-4 text-sm text-muted">Bijgewerkt op <time dateTime={content.updatedAt}>{dateFormat.format(new Date(content.updatedAt))}</time></p>
        </div>
      </div>
      <div className="container py-14 md:py-20">
        {content.sections.map((section) => (
          <section className="grid gap-6 border-t border-line-strong py-10 lg:grid-cols-[0.4fr_0.6fr]" key={section.title}>
            <div>
              <h2 className="text-2xl font-medium text-navy">{section.title}</h2>
              <p className="mt-3 max-w-md leading-7 text-muted">{section.text}</p>
            </div>
            <dl>
              {section.items.map((item) => (
                <div className="grid gap-1 border-b border-line py-4 first:pt-0 last:border-b-0 sm:grid-cols-[10rem_1fr] sm:gap-6" key={item.title}>
                  <dt className="font-semibold text-navy">{item.title}</dt>
                  <dd className="leading-7 text-muted">{item.text}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        <section className="grid gap-6 border-t border-line-strong py-10 lg:grid-cols-[0.4fr_0.6fr]">
          <h2 className="text-2xl font-medium text-navy">Veelgestelde vragen</h2>
          <div className="faq-list">
            {content.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}<ChevronDown aria-hidden="true" size={19} /></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
        <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-line-strong pt-8">
          <Link className="text-link" href={other.href}>{other.label} <ArrowRight aria-hidden="true" size={15} /></Link>
          <Link className="text-link" href="/contact/">Contact <ArrowRight aria-hidden="true" size={15} /></Link>
        </div>
      </div>
    </main>
  );
}

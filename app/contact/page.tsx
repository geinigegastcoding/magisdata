import Link from "next/link";
import { ArrowRight, Check, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { packages } from "@/content/offer";
import { getSeoRoute, metadataForPath } from "@/content/seo";
import { breadcrumbSchema, graphSchema, webPageSchema } from "@/schemas/seo";

export const metadata = metadataForPath("/contact/");

const agenda = [
  { title: "Je software en werk", text: "Welke programma’s gebruik je en wat komt elke week terug?" },
  { title: "Een workflow in beeld", text: "We laten zien hoe AI bijvoorbeeld een offerte of intake voorbereidt." },
  { title: "Een eerlijk advies", text: "Je hoort of een pilot zinvol is, wat die kost en wat een betere eerste stap is als het niet past." }
];

export default function ContactPage() {
  const seo = getSeoRoute("/contact/")!;
  const schema = graphSchema([
    { ...webPageSchema({ path: "/contact/", name: seo.title, description: seo.description }), "@type": "ContactPage" },
    breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact/" }])
  ]);

  return (
    <main>
      <JsonLd data={schema} />
      <section className="bg-blue-soft py-16 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="section-kicker">AI-Systeem Demo / Scan</p>
            <h1 className="mt-5 max-w-3xl text-balance text-[2.9rem] font-medium leading-[0.96] tracking-[-0.075em] text-navy sm:text-[4.8rem]">
              Zie in 15 minuten wat AI voor je kan voorbereiden.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-muted">
              Vertel kort welk werk steeds terugkomt en met welke software je werkt. We plannen daarna een
              gratis en vrijblijvende online demo.
            </p>
            <ol className="mt-9 grid max-w-xl border-t border-line-strong">
              {agenda.map((item, index) => (
                <li className="grid grid-cols-[2.4rem_1fr] border-b border-line-strong py-4" key={item.title}>
                  <span aria-hidden="true" className="text-xs font-bold leading-6 text-blue">0{index + 1}</span>
                  <span>
                    <strong className="block font-semibold text-navy">{item.title}</strong>
                    <span className="mt-1 block text-sm leading-6 text-muted">{item.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <ul className="check-list text-navy">
              <li><Check aria-hidden="true" size={17} /> Reactie binnen een werkdag</li>
              <li><Check aria-hidden="true" size={17} /> Je zit nergens aan vast</li>
            </ul>
            <div className="mt-8 grid gap-3 text-sm text-muted">
              <span className="flex items-center gap-3"><Mail aria-hidden="true" className="text-blue" size={17} /> <span>contact<span>@</span>magisdata.nl</span></span>
              <span className="flex items-center gap-3"><MapPin aria-hidden="true" className="text-blue" size={17} /> Voorschoten, actief in heel Nederland</span>
            </div>
          </div>
          <div className="relative border border-line-strong bg-white p-6 shadow-card md:p-9">
            {/* Ankers voor de links uit het prijsoverzicht; het formulier kiest op basis hiervan het onderwerp. */}
            {packages.map((item) => <span aria-hidden="true" className="absolute top-0 scroll-mt-28" id={item.id} key={item.id} />)}
            <p className="section-kicker">Vrijblijvend aanvragen</p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.06em] text-navy" id="contact-form-title">Vraag je demo aan.</h2>
            <p className="mt-3 text-sm leading-7 text-muted">Een paar zinnen is genoeg. Wil je je inschrijven voor de cursus, kies dat dan bij het onderwerp.</p>
            <ContactForm />
          </div>
        </div>
      </section>
      <section className="py-14">
        <div className="container flex flex-col justify-between gap-5 text-sm text-muted sm:flex-row">
          <span>Liever eerst lezen?</span>
          <span className="flex flex-wrap gap-x-8 gap-y-3">
            <Link className="text-link" href="/diensten/">Aanbod en prijzen <ArrowRight aria-hidden="true" size={15} /></Link>
            <Link className="text-link" href="/ai-offerte-assistent/">AI Offerte-assistent <ArrowRight aria-hidden="true" size={15} /></Link>
          </span>
        </div>
      </section>
    </main>
  );
}

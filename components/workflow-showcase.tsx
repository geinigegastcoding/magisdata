"use client";

import { useState } from "react";
import { ArrowRight, CalendarDays, Check, FileText, FolderOpen, Mail, Pause, Play, Send, Timer, UserCheck, type LucideIcon } from "lucide-react";

type Step = { icon: LucideIcon; title: string; quote?: string; rows?: [string, string?][]; done?: string[] };

// Voorbeelden met fictieve gegevens. Wat elk pakket kan, staat met bronnen in content/integrations.ts.
const examples: { company: string; software: string; steps: [Step, Step, Step] }[] = [
  {
    company: "Installatiebedrijf",
    software: "Outlook + Moneybird",
    steps: [
      { icon: Mail, title: "Aanvraag in Outlook", quote: "Kunnen jullie een laadpaal en 2 stopcontacten plaatsen?" },
      { icon: FileText, title: "Conceptofferte", rows: [["Laadpaal plaatsen", "€ 1.450"], ["2 stopcontacten", "€ 140"], ["Voorrijkosten", "€ 45"]] },
      { icon: UserCheck, title: "Klaar in Moneybird", done: ["Offerte staat als concept", "Antwoord klaar in Outlook"] }
    ]
  },
  {
    company: "Marketingbureau",
    software: "HubSpot + Gmail",
    steps: [
      { icon: Timer, title: "Stille deal in HubSpot", rows: [["Campagnevoorstel", "€ 5.470"], ["Laatste reactie", "5 dagen"]] },
      { icon: Send, title: "Opvolgmail", quote: "Hoi Sanne, is alles duidelijk, of wil je nog iets aanpassen?" },
      { icon: UserCheck, title: "Klaar in Gmail", done: ["Bericht staat als concept", "Taak klaar bij de deal"] }
    ]
  },
  {
    company: "Adviesbureau",
    software: "Outlook + Exact Online",
    steps: [
      { icon: CalendarDays, title: "Afspraak in Outlook", rows: [["Morgen", "10.00 uur"], ["Klant", "Van Dijk"]] },
      { icon: FolderOpen, title: "Klantbriefing", rows: [["Offerte", "staat open"], ["Laatste factuur", "betaald"], ["Laatste vraag", "planning"]] },
      { icon: UserCheck, title: "Klaar voor je belt", done: ["Briefing op één pagina", "Vervolgmail als concept"] }
    ]
  }
];
const roles = ["Er komt iets binnen", "AI bereidt voor", "Jij keurt goed"];

/**
 * Wisselt vanzelf: het voortgangsbalkje loopt in CSS en geeft aan het eind het volgende voorbeeld door.
 * Zo stopt de cyclus vanzelf buiten beeld (ScrollObserver), bij pauze en bij 'minder beweging', waar alles onder elkaar staat.
 */
export function WorkflowShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  return (
    <figure className="showcase" data-scroll-reveal>
      <div className={paused ? "showcase-stage is-paused" : "showcase-stage"}>
        <div className="showcase-slides">
          {examples.map((example, index) => (
            <div className={index === active ? "showcase-slide is-active" : "showcase-slide"} key={example.company}>
              <p className="showcase-head"><strong>{example.company}</strong><span>{example.software}</span></p>
              <ol>
                {example.steps.map(({ icon: Icon, ...step }, position) => (
                  <li key={step.title}>
                    <small>{roles[position]}</small>
                    <p className="showcase-title"><Icon aria-hidden="true" size={22} strokeWidth={1.7} /> {step.title}</p>
                    {step.quote ? <blockquote>“{step.quote}”</blockquote> : null}
                    {step.rows ? <dl>{step.rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl> : null}
                    {step.done ? <ul>{step.done.map((item) => <li key={item}><Check aria-hidden="true" size={17} strokeWidth={2.6} /> {item}</li>)}</ul> : null}
                    {position < 2 ? <span aria-hidden="true" className="showcase-arrow"><ArrowRight size={17} /></span> : null}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <div className="showcase-progress">
          {examples.map((example, index) => (
            <span aria-hidden="true" className={index < active ? "is-done" : undefined} key={example.company}>
              {index === active ? <i key={active} onAnimationEnd={() => setActive((active + 1) % examples.length)} /> : null}
            </span>
          ))}
          <button aria-label={paused ? "Speel de voorbeelden af" : "Pauzeer de voorbeelden"} className="focus-ring" onClick={() => setPaused(!paused)} type="button">
            {paused ? <Play aria-hidden="true" size={16} /> : <Pause aria-hidden="true" size={16} />}
          </button>
        </div>
      </div>
      <figcaption>Voorbeelden met fictieve gegevens</figcaption>
    </figure>
  );
}

import { Check, FileText, Mail, Mic, ReceiptText, Send, Table2, UserCheck, Users, X, type LucideIcon } from "lucide-react";

// Vlakke, concrete beelden zonder glow. Animaties spelen één keer af zodra het beeld in zicht komt (ScrollObserver).

type FlowRow = { icon: LucideIcon; title: string; text: string; tag: string };
const flows: Record<"work" | "software", FlowRow[]> = {
  work: [
    { icon: Mail, title: "Aanvraag", text: "Uit je mailbox of een spraakmemo", tag: "Binnen" },
    { icon: FileText, title: "Conceptofferte", text: "Je eigen tarieven en huisstijl", tag: "Concept" },
    { icon: Send, title: "Opvolging", text: "Bericht klaar als het stil blijft", tag: "Concept" }
  ],
  software: [
    { icon: Mail, title: "Outlook of Gmail", text: "De aanvraag", tag: "Lezen" },
    { icon: Users, title: "Je CRM", text: "De klant en eerdere afspraken", tag: "Lezen" },
    { icon: Table2, title: "Je tarieflijst", text: "Actuele prijzen", tag: "Lezen" },
    { icon: ReceiptText, title: "Je boekhouding", text: "De offerte", tag: "Concept" }
  ]
};

/** Vaste stappenkaart: in één blik leesbaar, zonder klikken. */
export function FlowCard({ variant }: { variant: keyof typeof flows }) {
  return (
    <ol className="flow-card" data-scroll-reveal>
      {flows[variant].map(({ icon: Icon, ...row }) => (
        <li key={row.title}>
          <span aria-hidden="true"><Icon size={22} strokeWidth={1.7} /></span>
          <div><strong>{row.title}</strong><small>{row.text}</small></div>
          <em>{row.tag}</em>
        </li>
      ))}
      <li className="is-you">
        <span aria-hidden="true"><UserCheck size={22} strokeWidth={1.7} /></span>
        <div><strong>Jij keurt goed</strong><small>Pas daarna gaat er iets de deur uit</small></div>
      </li>
    </ol>
  );
}

const before = ["Aanvraag lezen", "Klant en tarieven opzoeken", "Alles overtypen", "Offerte opmaken", "Zelf aan opvolgen denken"];
const after = ["Concept nakijken", "Aanpassen waar nodig", "Versturen"];

export function BeforeAfter() {
  return (
    <div className="before-after" data-scroll-reveal>
      <div>
        <p>Nu doe je zelf</p>
        <ul>{before.map((item) => <li key={item}><X aria-hidden="true" size={17} /> {item}</li>)}</ul>
      </div>
      <div className="is-after">
        <p>Met AI blijft over</p>
        <ul>{after.map((item) => <li key={item}><Check aria-hidden="true" size={17} strokeWidth={2.6} /> {item}</li>)}</ul>
      </div>
    </div>
  );
}

const waveform = [30, 55, 80, 45, 95, 60, 35, 75, 100, 50, 70, 40, 85, 55, 30, 65, 90, 45, 60, 35, 75, 50, 28, 42];

const quoteLines = [
  { text: "Groepenkast vervangen", price: "€ 780" },
  { text: "6 stopcontacten plaatsen", price: "€ 420" },
  { text: "Arbeid, 6 uur", price: "€ 390" }
];

export function OfferDemo() {
  return (
    <figure className="offer-demo" data-scroll-reveal>
      <div className="demo-card demo-voice">
        <p className="demo-step"><span>1</span> Jij spreekt in</p>
        <div aria-hidden="true" className="demo-wave">
          <Mic size={22} />
          <div>
            {waveform.map((height, index) => (
              <i key={index} style={{ height: `${height}%`, animationDelay: `${index * 55}ms` }} />
            ))}
          </div>
        </div>
        <blockquote>“Groepenkast vervangen bij De Vries, en zes stopcontacten erbij.”</blockquote>
      </div>

      <div className="demo-bridge">
        <div className="demo-core">M</div>
        <p className="demo-step"><span>2</span> AI zoekt op</p>
        <small>Klant + tarieven</small>
      </div>

      <div className="demo-card demo-quote">
        <p className="demo-step"><span>3</span> Jij keurt goed</p>
        <div className="demo-quote-head"><strong>Conceptofferte</strong><small>Fam. De Vries</small></div>
        <ul>
          {quoteLines.map((line, index) => (
            <li key={line.text} style={{ animationDelay: `${1700 + index * 260}ms` }}><span>{line.text}</span><span>{line.price}</span></li>
          ))}
          <li className="is-total" style={{ animationDelay: "2500ms" }}><strong>Totaal excl. btw</strong><strong>€ 1.590</strong></li>
        </ul>
        <div aria-hidden="true" className="demo-approve"><Check size={17} /> Goedkeuren en versturen</div>
      </div>
      <figcaption>Voorbeeld met fictieve gegevens</figcaption>
    </figure>
  );
}

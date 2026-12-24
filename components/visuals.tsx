import {
  Cable,
  CalendarDays,
  Check,
  Clock3,
  FileText,
  FolderOpen,
  KanbanSquare,
  Mail,
  Mic,
  Radar,
  ReceiptText,
  ScrollText,
  Send,
  Table2,
  Users,
  type LucideIcon
} from "lucide-react";

// Beelden in de stijl van de hero: dunne cirkelbanen met satellieten, vlak en zonder glow.
// De animaties spelen één keer af zodra het beeld in zicht komt (ScrollObserver) en eindigen in de rusttoestand.

const orbits = {
  software: {
    label: "Eén AI-systeem in het midden, verbonden met e-mail, agenda, CRM, facturatie, projecten en tarieven",
    items: [
      { label: "E-mail", icon: Mail },
      { label: "Agenda", icon: CalendarDays },
      { label: "CRM", icon: Users },
      { label: "Facturatie", icon: ReceiptText },
      { label: "Projecten", icon: KanbanSquare },
      { label: "Tarieven", icon: Table2 }
    ]
  },
  work: {
    label: "Eén AI-systeem in het midden, dat aanvragen, offertes, opvolging, dossiers en administratie voorbereidt",
    items: [
      { label: "Aanvragen", icon: Mail },
      { label: "Offertes", icon: FileText },
      { label: "Opvolging", icon: Send },
      { label: "Dossiers", icon: FolderOpen },
      { label: "Administratie", icon: ReceiptText }
    ]
  },
  tools: {
    label: "Zes gratis tools: offerte-demo, opvolg-radar, klantdossier, AI-spelregels, koppelingen en tijdsbesparing",
    items: [
      { label: "Offerte", icon: FileText },
      { label: "Opvolgen", icon: Radar },
      { label: "Dossier", icon: FolderOpen },
      { label: "Spelregels", icon: ScrollText },
      { label: "Koppelen", icon: Cable },
      { label: "Rekenen", icon: Clock3 }
    ]
  }
} satisfies Record<string, { label: string; items: { label: string; icon: LucideIcon }[] }>;

export type OrbitVariant = keyof typeof orbits;

export function Orbit({ variant }: { variant: OrbitVariant }) {
  const { label, items } = orbits[variant];
  const nodes = items.map((item, index) => {
    const angle = (index / items.length) * 2 * Math.PI - Math.PI / 2;
    // Afgerond, zodat server en browser exact dezelfde waarde schrijven.
    return { ...item, x: (50 + 39 * Math.cos(angle)).toFixed(2), y: (50 + 39 * Math.sin(angle)).toFixed(2) };
  });

  return (
    <div aria-label={label} className="orbit" data-scroll-reveal role="img">
      <svg aria-hidden="true" className="orbit-lines" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="39" />
        <circle className="is-inner" cx="50" cy="50" r="24" />
        {nodes.map((node) => <line key={node.label} x1="50" x2={node.x} y1="50" y2={node.y} />)}
        <g className="orbit-dots">
          <circle cx="50" cy="26" r="0.9" />
          <circle cx="29.2" cy="62" r="0.6" />
          <circle cx="70.8" cy="62" r="0.6" />
        </g>
      </svg>
      <div className="orbit-core"><strong>M</strong><span>AI-systeem</span></div>
      {nodes.map(({ icon: Icon, ...node }, index) => (
        <div
          className="orbit-node"
          key={node.label}
          style={{ left: `${node.x}%`, top: `${node.y}%`, animationDelay: `${250 + index * 110}ms` }}
        >
          <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
          <span>{node.label}</span>
        </div>
      ))}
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

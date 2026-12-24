"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ChevronDown, Plus, X } from "lucide-react";
import { CopyButton, TakeAlongButton } from "@/components/tools/tool-actions";
import { trackEvent } from "@/lib/analytics-consent";
import { buildRadar, formatAmount, parseAmount, parseRows, stages, type OpenQuote, type Stage } from "@/lib/follow-up";

const ring: Record<Stage, number> = { call: 15, last: 24, message: 32, close: 40, wait: 46 };
const samples: [string, number, number][] = [
  ["Bakkerij Zonneveld", 2450, 12],
  ["Studio Noordzij", 6800, 17],
  ["Familie Jansen", 1890, 6],
  ["Hotel Waterland", 9400, 28],
  ["Garage De Kom", 740, 2],
  ["Praktijk Linde", 3200, 52]
];

const isoDate = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
let nextId = 0;
const withId = (quote: Omit<OpenQuote, "id">): OpenQuote => ({ ...quote, id: `q${(nextId += 1)}` });

function sampleQuotes() {
  return samples.map(([customer, amount, days]) => {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return withId({ customer, amount, sentOn: isoDate(date) });
  });
}

export function FollowUpRadar() {
  // Pas na het laden, omdat de voorbeelden van de datum van vandaag afhangen.
  const [today, setToday] = useState<string | null>(null);
  const [quotes, setQuotes] = useState<OpenQuote[]>([]);
  const [isSample, setIsSample] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [formal, setFormal] = useState(false);
  const [sender, setSender] = useState("");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    setToday(isoDate(new Date()));
    setQuotes(sampleQuotes());
  }, []);

  const items = useMemo(() => (today ? buildRadar(quotes, today, { formal, sender }) : []), [quotes, today, formal, sender]);
  const selected = items.find((item) => item.id === selectedId) ?? items[0];
  const total = quotes.reduce((sum, quote) => sum + quote.amount, 0);
  const urgent = items.filter((item) => item.stage !== "wait");
  const largest = Math.max(1, ...quotes.map((quote) => quote.amount));

  const add = (rows: Omit<OpenQuote, "id">[]) => {
    const added = rows.map(withId);
    setQuotes((current) => (isSample ? added : [...current, ...added]));
    setIsSample(false);
    setSelectedId(added[0]?.id ?? null);
    trackEvent("tool_run", { tool: "opvolg-radar", rows: rows.length });
  };

  const addOne = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const amount = parseAmount(String(data.get("amount")));
    if (amount === null) {
      setFeedback("Vul een bedrag in, bijvoorbeeld 1.250.");
      return;
    }
    add([{ customer: String(data.get("customer")).trim(), amount, sentOn: String(data.get("sentOn")) }]);
    setFeedback("");
    form.reset();
  };

  const paste = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { quotes: rows, skipped } = parseRows(String(new FormData(form).get("rows")));
    if (rows.length) add(rows);
    setFeedback(
      rows.length
        ? `${rows.length} ${rows.length === 1 ? "offerte" : "offertes"} toegevoegd.${skipped.length ? ` ${skipped.length} ${skipped.length === 1 ? "rij" : "rijen"} overgeslagen: klant, bedrag of datum ontbreekt.` : ""}`
        : "Geen offertes gevonden. Zet in elke rij een klant, bedrag en datum."
    );
    if (rows.length) form.reset();
  };

  return (
    <div className="tool">
      <div className="radar-tool">
        <div className="radar-view">
          <div className="radar">
            <svg aria-hidden="true" viewBox="0 0 100 100">
              {[46, 36, 25, 14].map((radius) => <circle cx="50" cy="50" key={radius} r={radius} />)}
              <line x1="50" x2="50" y1="4" y2="96" /><line x1="4" x2="96" y1="50" y2="50" />
              <g className="radar-sweep"><line x1="50" x2="50" y1="50" y2="4" /></g>
            </svg>
            <span aria-hidden="true" className="radar-core">Nu</span>
            {items.map((item, index) => {
              const angle = index * 2.4 - 1.1;
              const radius = ring[item.stage];
              return (
                <button
                  aria-label={`${item.customer}, € ${formatAmount(item.amount)}, ${stages[item.stage].label}`}
                  aria-pressed={item.id === selected?.id}
                  className={`radar-dot is-${item.stage}${Math.sin(angle) < 0 ? " is-upper" : ""}`}
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  style={{
                    left: `${50 + radius * Math.cos(angle)}%`,
                    top: `${50 + radius * Math.sin(angle)}%`,
                    ["--size" as string]: `${14 + 20 * Math.sqrt(item.amount / largest)}px`
                  }}
                  type="button"
                >
                  <i />
                  {items.length <= 10 ? <span>{item.customer}</span> : null}
                </button>
              );
            })}
          </div>
          <p className="radar-legend">Dichter bij het midden = eerder doen. Grotere stip = hoger bedrag.</p>
        </div>

        <div className="radar-side">
          <div className="radar-stats">
            <p><strong>€ {formatAmount(total)}</strong><span>staat open</span></p>
            <p><strong>{urgent.length}</strong><span>{urgent.length === 1 ? "vraagt" : "vragen"} actie</span></p>
          </div>
          <ul className="radar-list">
            {items.map((item) => (
              <li className={item.id === selected?.id ? "is-active" : undefined} key={item.id}>
                <button onClick={() => setSelectedId(item.id)} type="button">
                  <span><strong>{item.customer}</strong><small>{item.days === 0 ? "vandaag" : `${item.days} ${item.days === 1 ? "dag" : "dagen"}`} · € {formatAmount(item.amount)}</small></span>
                  <em className={`is-${item.stage}`}>{stages[item.stage].label}</em>
                </button>
                <button aria-label={`Verwijder ${item.customer}`} onClick={() => setQuotes((current) => current.filter((quote) => quote.id !== item.id))} type="button"><X aria-hidden="true" size={16} /></button>
              </li>
            ))}
          </ul>
          {today && items.length === 0 ? <p className="tool-empty">Nog geen offertes. Voeg er hieronder een toe.</p> : null}
        </div>
      </div>

      {selected ? (
        <div className="radar-message">
          <div>
            <p className="section-kicker">{stages[selected.stage].label}</p>
            <h2>Bericht voor {selected.customer}</h2>
            <div aria-label="Aanspreekvorm" className="tool-chips" role="group">
              <button aria-pressed={!formal} onClick={() => setFormal(false)} type="button">Je</button>
              <button aria-pressed={formal} onClick={() => setFormal(true)} type="button">U</button>
            </div>
            <label className="tool-field" htmlFor="radar-sender">Je naam<input autoComplete="name" id="radar-sender" onChange={(event) => setSender(event.target.value)} value={sender} /></label>
          </div>
          <div>
            <p className="radar-draft">{selected.message}</p>
            <div className="tool-actions">
              <CopyButton label="Kopieer bericht" text={selected.message} tool="opvolg-radar" />
              <TakeAlongButton
                prefill={{ question: `Ik heb de opvolg-radar geprobeerd. ${isSample ? "" : `Wij hebben ${quotes.length} ${quotes.length === 1 ? "offerte" : "offertes"} ingevuld. `}Zo volgen wij offertes nu op: ` }}
                tool="opvolg-radar"
              >
                Automatisch laten klaarzetten?
              </TakeAlongButton>
            </div>
          </div>
        </div>
      ) : null}

      <details className="tool-details" id="eigen-offertes" open>
        <summary>Zet je eigen offertes erin <ChevronDown aria-hidden="true" size={19} /></summary>
        <div className="radar-forms">
          <form onSubmit={addOne}>
            <label className="tool-field" htmlFor="radar-customer">Klant<input id="radar-customer" name="customer" required /></label>
            <label className="tool-field" htmlFor="radar-amount">Bedrag<input id="radar-amount" inputMode="decimal" name="amount" placeholder="1.250" required /></label>
            <label className="tool-field" htmlFor="radar-date">Verstuurd op<input id="radar-date" max={today ?? undefined} name="sentOn" required type="date" /></label>
            <button className="button-secondary focus-ring" type="submit"><Plus aria-hidden="true" size={16} /> Toevoegen</button>
          </form>
          <form onSubmit={paste}>
            <label className="tool-field" htmlFor="radar-rows">
              Of plak rijen uit Excel
              <textarea id="radar-rows" name="rows" placeholder={"Klant\tBedrag\tDatum\nVoorbeeld BV\t1.250\t3-12-2026"} required rows={4} />
            </label>
            <button className="button-secondary focus-ring" type="submit"><Plus aria-hidden="true" size={16} /> Rijen inlezen</button>
          </form>
        </div>
        <p aria-live="polite" className="tool-feedback">{feedback}</p>
      </details>
      <p className="tool-note">De namen en bedragen hierboven zijn voorbeelden, tot je zelf iets invult. Je gegevens blijven in deze browser.</p>
    </div>
  );
}

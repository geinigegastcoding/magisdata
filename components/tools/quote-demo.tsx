"use client";

import { useMemo, useState } from "react";
import { ChevronDown, CircleHelp, PencilLine, Plus, Sparkles, X } from "lucide-react";
import { CopyButton, PrintButton, TakeAlongButton } from "@/components/tools/tool-actions";
import { trackEvent } from "@/lib/analytics-consent";
import { formatAmount } from "@/lib/follow-up";
import { buildQuote, keywordsFor, presets, type Mark, type PriceItem, type Quote } from "@/lib/quote-demo";

const euro = (amount: number) => `€ ${formatAmount(Math.round(amount * 100) / 100)}`;
const plainUnits = new Set(["stuk", "keer", ""]);
const quantityLabel = (quantity: number, item: PriceItem) =>
  `${formatAmount(quantity)}${plainUnits.has(item.unit) ? "" : ` ${item.unit}`} × ${euro(item.price)}`;

function MarkedText({ text, marks }: { text: string; marks: Mark[] }) {
  let cursor = 0;
  return (
    <p className="quote-read">
      {marks.map((mark, index) => {
        const before = text.slice(cursor, mark.start);
        cursor = mark.end;
        return (
          <span key={mark.start}>
            {before}
            <mark className={`is-${mark.kind}`} style={{ animationDelay: `${index * 140}ms` }}>{text.slice(mark.start, mark.end)}</mark>
          </span>
        );
      })}
      {text.slice(cursor)}
    </p>
  );
}

function quoteToText(quote: Quote, vat: number) {
  const tax = (quote.subtotal * vat) / 100;
  return [
    "Conceptofferte",
    `Klant: ${quote.customer ?? "nog invullen"}`,
    ...(quote.deadline ? [`Planning: ${quote.deadline}`] : []),
    "",
    ...quote.lines.map((line) => `${line.item.name}: ${quantityLabel(line.quantity, line.item)} = ${euro(line.total)}`),
    "",
    `Subtotaal: ${euro(quote.subtotal)}`,
    `Btw ${vat}%: ${euro(tax)}`,
    `Totaal: ${euro(quote.subtotal + tax)}`
  ].join("\n");
}

export function QuoteDemo() {
  const [presetId, setPresetId] = useState(presets[0].id);
  const [text, setText] = useState(presets[0].request);
  const [items, setItems] = useState<PriceItem[]>(presets[0].items);
  const [built, setBuilt] = useState(false);
  const [vat, setVat] = useState(21);
  const quote = useMemo(() => buildQuote(text, items), [text, items]);
  const tax = (quote.subtotal * vat) / 100;

  const choosePreset = (id: string) => {
    const next = presets.find((preset) => preset.id === id)!;
    setPresetId(id);
    setText(next.request);
    setItems(next.items);
    setBuilt(false);
  };
  const updateItem = (id: string, change: Partial<PriceItem>) =>
    setItems((current) => current.map((entry) => (entry.id === id ? { ...entry, ...change } : entry)));

  return (
    <div className="tool">
      <div className="quote-tool">
        <div className="tool-panel is-soft no-print">
          <p className="demo-step"><span>1</span> De aanvraag</p>
          <div aria-label="Kies een voorbeeld" className="tool-chips" role="group">
            {presets.map((preset) => (
              <button aria-pressed={preset.id === presetId} key={preset.id} onClick={() => choosePreset(preset.id)} type="button">{preset.label}</button>
            ))}
          </div>
          {built ? (
            <>
              <MarkedText marks={quote.marks} text={text} />
              <button className="button-secondary focus-ring mt-6" onClick={() => setBuilt(false)} type="button">
                <PencilLine aria-hidden="true" size={16} /> Aanvraag aanpassen
              </button>
            </>
          ) : (
            <>
              <label className="sr-only" htmlFor="quote-request">Aanvraag van de klant</label>
              <textarea id="quote-request" maxLength={1500} onChange={(event) => setText(event.target.value)} rows={6} value={text} />
              <button
                className="button-primary focus-ring mt-4 w-full"
                disabled={!text.trim()}
                onClick={() => {
                  setBuilt(true);
                  trackEvent("tool_run", { tool: "offerte-demo", preset: presetId });
                }}
                type="button"
              >
                <Sparkles aria-hidden="true" size={17} /> Maak conceptofferte
              </button>
            </>
          )}
        </div>

        <div aria-hidden="true" className={built ? "quote-link is-on no-print" : "quote-link no-print"}><i /><span>M</span></div>

        <div aria-live="polite" className={built ? "tool-panel quote-sheet print-area" : "tool-panel quote-sheet is-empty"}>
          <p className="demo-step no-print"><span>2</span> De conceptofferte</p>
          {!built ? (
            <div aria-hidden="true" className="quote-skeleton"><i /><i /><i /><i /><b /></div>
          ) : quote.lines.length === 0 ? (
            <p className="tool-empty">Hier staat niets in dat op de prijslijst voorkomt. Noem een dienst, of voeg hieronder een eigen regel toe.</p>
          ) : (
            <>
              <div className="demo-quote-head">
                <strong>Conceptofferte</strong>
                <small>{quote.customer ?? "Klant nog invullen"}{quote.deadline ? ` · ${quote.deadline.toLowerCase()}` : ""}</small>
              </div>
              <ul className="quote-lines">
                {quote.lines.map((line, index) => (
                  <li key={line.item.id} style={{ animationDelay: `${450 + index * 160}ms` }}>
                    <span>{line.item.name}<small>{quantityLabel(line.quantity, line.item)}</small></span>
                    <span>{euro(line.total)}</span>
                  </li>
                ))}
              </ul>
              <dl className="quote-total">
                <div><dt>Subtotaal</dt><dd>{euro(quote.subtotal)}</dd></div>
                <div><dt>Btw {vat}%</dt><dd>{euro(tax)}</dd></div>
                <div><dt>Totaal</dt><dd>{euro(quote.subtotal + tax)}</dd></div>
              </dl>
            </>
          )}
        </div>
      </div>

      {built && quote.questions.length ? (
        <div className="quote-questions no-print">
          <p><CircleHelp aria-hidden="true" size={19} /> Nog even nagaan</p>
          <ul>{quote.questions.map((question) => <li key={question}>{question}</li>)}</ul>
        </div>
      ) : null}

      {built && quote.lines.length ? (
        <div className="tool-actions no-print">
          <CopyButton label="Kopieer offerte" text={quoteToText(quote, vat)} tool="offerte-demo" />
          <PrintButton tool="offerte-demo" />
          <TakeAlongButton
            prefill={{ question: `Ik heb de offerte-demo geprobeerd met deze aanvraag:\n“${text.trim()}”\n\nZo maken wij nu offertes: ` }}
            tool="offerte-demo"
          >
            Bespreek dit in een demo
          </TakeAlongButton>
        </div>
      ) : null}

      <details className="tool-details no-print">
        <summary>Reken met je eigen tarieven <ChevronDown aria-hidden="true" size={19} /></summary>
        <div className="price-list">
          <div aria-hidden="true" className="price-row is-head"><span>Dienst</span><span>Eenheid</span><span>Prijs</span><span /></div>
          {items.map((entry) => (
            <div className="price-row" key={entry.id}>
              <input
                aria-label="Dienst"
                onChange={(event) => updateItem(entry.id, { name: event.target.value, keywords: keywordsFor(event.target.value), verbs: [] })}
                value={entry.name}
              />
              <input aria-label={`Eenheid van ${entry.name}`} onChange={(event) => updateItem(entry.id, { unit: event.target.value })} value={entry.unit} />
              <input
                aria-label={`Prijs van ${entry.name}`}
                min={0}
                onChange={(event) => updateItem(entry.id, { price: Math.max(0, Number(event.target.value) || 0) })}
                type="number"
                value={entry.price}
              />
              <button aria-label={`Verwijder ${entry.name}`} onClick={() => setItems((current) => current.filter((row) => row.id !== entry.id))} type="button"><X aria-hidden="true" size={17} /></button>
              {entry.always === undefined ? null : (
                <label className="price-always">
                  <input checked={entry.always} onChange={(event) => updateItem(entry.id, { always: event.target.checked })} type="checkbox" /> Komt op elke offerte
                </label>
              )}
            </div>
          ))}
          <div className="price-foot">
            <button
              className="text-link"
              onClick={() => setItems((current) => [...current, { id: `eigen-${Date.now()}`, name: "", unit: "stuk", price: 0, keywords: [] }])}
              type="button"
            >
              <Plus aria-hidden="true" size={16} /> Regel toevoegen
            </button>
            <label>
              Btw
              <select onChange={(event) => setVat(Number(event.target.value))} value={vat}>
                {[21, 9, 0].map((rate) => <option key={rate} value={rate}>{rate}%</option>)}
              </select>
            </label>
          </div>
        </div>
      </details>
      <p className="tool-note">
        Deze demo werkt met vaste regels en verzonnen tarieven, in je eigen browser. In een echt systeem leest een AI-model mee, met jouw prijslijst en klanten.
      </p>
    </div>
  );
}

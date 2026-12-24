"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, Check, CircleHelp, Mail, Mic, PencilLine, Play, ReceiptText, ShieldCheck, Users, type LucideIcon } from "lucide-react";
import { euro, MarkedText } from "@/components/tools/quote-parts";
import { CopyButton, TakeAlongButton } from "@/components/tools/tool-actions";
import { trackEvent } from "@/lib/analytics-consent";
import { buildQuote, type QuoteLine } from "@/lib/quote-demo";
import { contactOf, estimate, followUpMail, getScenario, isFormal, openQuestions, quoteMail, scenarios, software, type Scenario, type ToolKind } from "@/lib/system-demo";

const work = ["Aanvraag lezen", "Tarieven opzoeken", "Offerte opbouwen", "Concepten klaarzetten"];
const steps = ["Conceptofferte", "Klaar in je software", "Opvolging op dag 5"];
const toolLabels: Record<ToolKind, string> = { mail: "E-mail", crm: "CRM", books: "Boekhouding" };
const toolIcons: Record<ToolKind, LucideIcon> = { mail: Mail, crm: Users, books: ReceiptText };
const kinds = Object.keys(toolLabels) as ToolKind[];
const wave = [30, 55, 80, 45, 95, 60, 35, 75, 100, 50, 70, 40, 85, 55, 30, 65, 90, 45, 60, 35];

const number = (value: number) => new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 2 }).format(value);

function lineDetail(line: QuoteLine, scenario: Scenario) {
  const item = scenario.items.find((entry) => entry.id === line.item.id)!;
  const amount = `${number(line.quantity)}${item.unit === "meter" ? " meter" : ""}`;
  return item.material
    ? `${amount} × ${euro(item.price)} (arbeid ${euro(item.hours * item.rate)}, materiaal ${euro(item.material)})`
    : `${amount} × ${number(item.hours)} uur à ${euro(item.rate)}`;
}

export function SystemDemo() {
  const [scenarioId, setScenarioId] = useState<Scenario["id"]>("bureau");
  const [own, setOwn] = useState(false);
  const [text, setText] = useState(scenarios[0].request);
  // null = nog niet gestart, 0 tot 3 = bezig met dat onderdeel, 4 = klaar.
  const [progress, setProgress] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const [tools, setTools] = useState<Record<ToolKind, number>>({ mail: 0, crm: 0, books: 0 });
  const [approved, setApproved] = useState<ToolKind[]>([]);
  const [formalChoice, setFormalChoice] = useState<boolean | null>(null);
  const [draft, setDraft] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const scenario = getScenario(scenarioId)!;
  const quote = useMemo(() => buildQuote(text, scenario.items), [text, scenario]);
  const totals = estimate(quote, scenario);
  const contact = contactOf(text, quote.customer);
  const formal = formalChoice ?? isFormal(contact);
  const intro = quoteMail(quote, scenario, contact, formal);
  const followUp = followUpMail(quote, scenario, contact, formal);
  const chosen = (kind: ToolKind) => software[kind][tools[kind]];
  const customer = quote.customer ?? "Klant nog invullen";
  const questions = openQuestions(text, quote, scenario);
  const done = progress !== null && progress >= work.length;

  const load = (next: Scenario, isOwn = false) => {
    setScenarioId(next.id);
    setOwn(isOwn);
    setText(isOwn ? "" : next.request);
    setProgress(null);
  };

  useEffect(() => {
    // Voor een link in een mail of bericht: /demo/?voorbeeld=bouw
    const wanted = getScenario(new URLSearchParams(window.location.search).get("voorbeeld"));
    if (wanted) load(wanted);
  }, []);

  useEffect(() => {
    if (progress === null || progress >= work.length) return;
    const timer = window.setTimeout(() => setProgress(progress + 1), 600);
    return () => window.clearTimeout(timer);
  }, [progress]);

  // De knop waarop je klikte verdwijnt: zet de focus op de demo zelf, zodat het toetsenbord daar verdergaat.
  const toTop = () => {
    root.current?.focus({ preventScroll: true });
    if (root.current && root.current.getBoundingClientRect().top < 76) root.current.scrollIntoView({ block: "start" });
  };

  const start = () => {
    setStep(0);
    setApproved([]);
    setFormalChoice(null);
    setDraft(null);
    setProgress(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? work.length : 0);
    trackEvent("tool_run", { tool: "live-demo", preset: own ? "eigen" : scenarioId });
    toTop();
  };

  const goTo = (next: number, focus = false) => {
    setStep(next);
    if (focus) tabs.current[next]?.focus({ preventScroll: true });
    trackEvent("tool_step", { tool: "live-demo", step: next + 1 });
  };
  const onTabKey = (event: KeyboardEvent) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!move) return;
    event.preventDefault();
    goTo((step + move + steps.length) % steps.length, true);
  };

  const quoteText = [
    "Conceptofferte",
    `Klant: ${customer}`,
    ...(quote.deadline ? [`Gewenste planning: ${quote.deadline}`] : []),
    `Doorlooptijd: ongeveer ${totals.days} ${totals.days === 1 ? "werkdag" : "werkdagen"}`,
    "",
    ...quote.lines.map((line) => `${line.item.name}: ${lineDetail(line, scenario)} = ${euro(line.total)}`),
    "",
    `Subtotaal: ${euro(quote.subtotal)}`,
    `Btw 21%: ${euro(quote.subtotal * 0.21)}`,
    `Totaal: ${euro(quote.subtotal * 1.21)}`
  ].join("\n");

  if (progress !== null && !done) {
    return (
      <div className="tool live-demo" ref={root} tabIndex={-1}>
        <div className="tool-panel live-run" role="status">
          <div aria-hidden="true" className="live-orbit"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" /><circle cx="50" cy="50" r="32" /><g><circle cx="50" cy="4" r="2.6" /></g></svg><span>M</span></div>
          <ol>
            {work.map((label, index) => (
              <li className={index < progress ? "is-done" : index === progress ? "is-busy" : undefined} key={label}>
                <span aria-hidden="true">{index < progress ? <Check size={15} strokeWidth={3} /> : index + 1}</span>{label}
              </li>
            ))}
          </ol>
        </div>
      </div>
    );
  }

  if (!done) {
    return (
      <div className="tool live-demo" ref={root} tabIndex={-1}>
        <div className="live-start">
          <div className="tool-panel is-soft">
            <div aria-label="Kies een voorbeeld" className="tool-chips" role="group">
              {scenarios.map((item) => (
                <button aria-pressed={!own && item.id === scenarioId} key={item.id} onClick={() => load(item)} type="button">{item.label}</button>
              ))}
              <button aria-pressed={own} onClick={() => { if (!own) load(scenario, true); }} type="button">Eigen tekst</button>
            </div>
            <label className="live-source" htmlFor="live-request">
              {own ? <PencilLine aria-hidden="true" size={17} /> : scenario.kind === "mail" ? <Mail aria-hidden="true" size={17} /> : <Mic aria-hidden="true" size={17} />}
              {own ? "Plak of typ een aanvraag" : scenario.source}
              {!own && scenario.kind === "memo" ? <span aria-hidden="true" className="live-wave">{wave.map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</span> : null}
            </label>
            <textarea
              id="live-request"
              maxLength={1500}
              onChange={(event) => setText(event.target.value)}
              placeholder={scenario.id === "bureau" ? "Bijvoorbeeld: we willen een landingspagina en 4 advertenties, graag voor 1 mei." : "Bijvoorbeeld: bij mevrouw Visser 2 stopcontacten en een laadpaal, graag volgende maand."}
              rows={own ? 7 : 9}
              value={text}
            />
            <button className="button-primary focus-ring" disabled={!text.trim()} onClick={start} type="button">
              <Play aria-hidden="true" fill="currentColor" size={15} /> Start het systeem
            </button>
          </div>

          <div className="tool-panel live-rates">
            <h2>De tarieflijst</h2>
            {own ? (
              <div aria-label="Kies een tarieflijst" className="tool-chips" role="group">
                {scenarios.map((item) => <button aria-pressed={item.id === scenarioId} key={item.id} onClick={() => setScenarioId(item.id)} type="button">{item.label}</button>)}
              </div>
            ) : null}
            <ul>
              {scenario.items.map((item) => (
                <li key={item.id}>
                  <span>{item.name}<small>{item.material ? `${number(item.hours)} uur + materiaal` : `${number(item.hours)} uur à ${euro(item.rate)}`}</small></span>
                  <span>{euro(item.price)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="tool-note">Voorbeeldklanten en voorbeeldtarieven. De demo werkt met vaste regels, zonder echte AI of koppeling. Je tekst blijft in je browser.</p>
      </div>
    );
  }

  if (!quote.lines.some((line) => !line.item.always)) {
    return (
      <div className="tool live-demo" ref={root} tabIndex={-1}>
        <div className="tool-panel live-none" role="status">
          <h2>Geen dienst herkend.</h2>
          <p>Deze demo kent alleen de tarieflijst. Noem bijvoorbeeld: {scenario.items.filter((item) => !item.always).map((item) => item.name.toLowerCase()).join(", ")}.</p>
          <p>Een echt systeem begrijpt ook vrije zinnen en jouw eigen diensten.</p>
          <button className="button-primary focus-ring" onClick={() => { setProgress(null); toTop(); }} type="button"><PencilLine aria-hidden="true" size={16} /> Aanvraag aanpassen</button>
        </div>
      </div>
    );
  }

  return (
    <div className="tool live-demo" ref={root} tabIndex={-1}>
      <div aria-label="Resultaat" className="live-tabs" role="tablist">
        {steps.map((label, index) => (
          <button
            aria-controls="live-panel"
            aria-selected={index === step}
            id={`live-tab-${index}`}
            key={label}
            onClick={() => goTo(index)}
            onKeyDown={onTabKey}
            ref={(element) => { tabs.current[index] = element; }}
            role="tab"
            tabIndex={index === step ? 0 : -1}
            type="button"
          >
            <span aria-hidden="true">{index + 1}</span>{label}
          </button>
        ))}
      </div>

      <div aria-labelledby={`live-tab-${step}`} className="tool-panel live-panel" id="live-panel" key={step} role="tabpanel" tabIndex={0}>
        {step === 0 ? (
          <div className="live-quote">
            <div>
              <p className="live-label">Dit las het systeem</p>
              <MarkedText marks={quote.marks} text={text} />
              {questions.length ? (
                <div className="live-questions">
                  <p><CircleHelp aria-hidden="true" size={18} /> Nog even nagaan</p>
                  <ul>{questions.map((question) => <li key={question}>{question}</li>)}</ul>
                </div>
              ) : null}
            </div>
            <div className="live-sheet">
              <div className="demo-quote-head"><span className="live-logo">Jouw logo</span><strong>Conceptofferte</strong><small>{customer}</small></div>
              <ul className="quote-lines">
                {quote.lines.map((line, index) => (
                  <li key={line.item.id} style={{ animationDelay: `${120 + index * 90}ms` }}>
                    <span>{line.item.name}<small>{lineDetail(line, scenario)}</small></span>
                    <span>{euro(line.total)}</span>
                  </li>
                ))}
              </ul>
              {totals.material ? (
                <p className="live-split"><i style={{ width: `${(totals.labour / (totals.labour + totals.material)) * 100}%` }} /><span>Arbeid {euro(totals.labour)}</span><span>Materiaal {euro(totals.material)}</span></p>
              ) : null}
              <dl className="quote-total">
                <div><dt>Doorlooptijd</dt><dd>ongeveer {totals.days} {totals.days === 1 ? "werkdag" : "werkdagen"}</dd></div>
                {quote.deadline ? <div><dt>Gewenst</dt><dd>{quote.deadline.toLowerCase()}</dd></div> : null}
                <div><dt>Subtotaal</dt><dd>{euro(quote.subtotal)}</dd></div>
                <div><dt>Btw 21%</dt><dd>{euro(quote.subtotal * 0.21)}</dd></div>
                <div><dt>Totaal</dt><dd>{euro(quote.subtotal * 1.21)}</dd></div>
              </dl>
            </div>
          </div>
        ) : null}

        {step === 1 ? (
          <>
            <p className="live-badge"><ShieldCheck aria-hidden="true" size={18} /> Alles staat klaar als concept. Jij geeft akkoord.</p>
            <div className="live-hub"><span aria-hidden="true">M</span></div>
            <ul className="live-actions">
              {kinds.map((kind) => {
                const Icon = toolIcons[kind];
                const tool = chosen(kind);
                const ok = approved.includes(kind);
                return (
                  <li className={ok ? "is-ok" : undefined} key={kind}>
                    <div aria-label={`${toolLabels[kind]} kiezen`} className="tool-chips" role="group">
                      {software[kind].map((item, index) => (
                        <button aria-pressed={index === tools[kind]} key={item.name} onClick={() => setTools((current) => ({ ...current, [kind]: index }))} type="button">{item.name}</button>
                      ))}
                    </div>
                    <p className="live-action-head"><Icon aria-hidden="true" size={20} /><strong>{kind === "mail" ? "Conceptmail" : kind === "crm" ? "Deal bijwerken" : "Offerte aanmaken"}</strong><em>via {tool.route}</em></p>
                    {kind === "mail" ? (
                      <div className="live-preview"><strong>{intro.subject}</strong><p>{intro.body}</p></div>
                    ) : (
                      <dl className="live-preview">
                        {(kind === "crm"
                          ? [["Deal", customer], ["Waarde", euro(quote.subtotal)], ["Fase", "Offerte klaar"], ["Taak", "Opvolgen op dag 5"]]
                          : [["Contact", customer], ["Regels", String(quote.lines.length)], ["Excl. btw", euro(quote.subtotal)], ["Status", "Concept"]]
                        ).map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
                      </dl>
                    )}
                    <button aria-pressed={ok} className="live-approve" onClick={() => setApproved((current) => (ok ? current.filter((item) => item !== kind) : [...current, kind]))} type="button">
                      {ok ? <><Check aria-hidden="true" size={17} strokeWidth={3} /> Akkoord van jou</> : "Geef akkoord"}
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        ) : null}

        {step === 2 ? (
          <div className="live-follow">
            <div>
              <ol className="live-days">
                <li><span>Dag 0</span><strong>Jij verstuurt de offerte</strong></li>
                <li><span>Dag 1–4</span><strong>Het blijft stil</strong></li>
                <li className="is-now"><span>Dag 5</span><strong>Je opvolgmail staat klaar</strong></li>
              </ol>
              <div aria-label="Aanspreekvorm" className="tool-chips" role="group">
                {[false, true].map((value) => (
                  <button aria-pressed={formal === value} key={String(value)} onClick={() => { setFormalChoice(value); setDraft(null); }} type="button">{value ? "U" : "Je"}</button>
                ))}
              </div>
            </div>
            <div className="live-mail">
              <p className="live-badge"><ShieldCheck aria-hidden="true" size={18} /> Jij controleert en verstuurt zelf</p>
              <p className="live-subject"><span>Onderwerp</span>{followUp.subject}</p>
              <label className="sr-only" htmlFor="live-follow">Opvolgmail, aan te passen</label>
              <textarea id="live-follow" onChange={(event) => setDraft(event.target.value)} rows={13} value={draft ?? followUp.body} />
            </div>
          </div>
        ) : null}
      </div>

      <div className="tool-actions live-next">
        {step < 2 ? (
          <button className="button-primary focus-ring" onClick={() => { toTop(); goTo(step + 1, true); }} type="button">{steps[step + 1]} <ArrowRight aria-hidden="true" size={17} /></button>
        ) : (
          <TakeAlongButton
            prefill={{
              software: kinds.map((kind) => chosen(kind).name).join(", "),
              question: `Ik heb de live demo geprobeerd met ${own ? "een eigen aanvraag" : `het voorbeeld ${scenario.label}`}. Bij ons gaat het vooral om: `
            }}
            tool="live-demo"
          >
            Plan een gratis 15-min scan
          </TakeAlongButton>
        )}
        {step !== 1 ? <CopyButton key={step} label={step === 0 ? "Kopieer offerte" : "Kopieer opvolgmail"} text={step === 0 ? quoteText : `Onderwerp: ${followUp.subject}\n\n${draft ?? followUp.body}`} tool="live-demo" /> : null}
        <button className="button-secondary focus-ring" onClick={() => { setProgress(null); toTop(); }} type="button"><PencilLine aria-hidden="true" size={16} /> Andere aanvraag</button>
      </div>
      <p className="tool-note">Een demo met verzonnen klanten en tarieven. Er is niets gekoppeld en er wordt niets verstuurd.</p>
    </div>
  );
}

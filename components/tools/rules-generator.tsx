"use client";

import { useState } from "react";
import { Ban, Check, UserRoundX } from "lucide-react";
import { CopyButton, PrintButton, TakeAlongButton } from "@/components/tools/tool-actions";
import { buildRules, dataTypes, defaultRules, joinNames, rulesToText, type DataKey, type DataRule, type RulesInput } from "@/lib/ai-rules";

const toolOptions = ["Claude", "ChatGPT", "Microsoft Copilot", "Gemini", "Mistral"];
const ruleOptions: { value: DataRule; label: string }[] = [
  { value: "yes", label: "Mag" },
  { value: "anonymous", label: "Zonder namen" },
  { value: "no", label: "Nooit" }
];

export function RulesGenerator() {
  const [input, setInput] = useState<RulesInput>(defaultRules);
  const set = (change: Partial<RulesInput>) => setInput((current) => ({ ...current, ...change }));
  const rules = buildRules(input);
  const columns = [
    { key: "yes", title: "Mag in AI", icon: Check, items: rules.allowed },
    { key: "anonymous", title: "Alleen zonder namen", icon: UserRoundX, items: rules.anonymous },
    { key: "no", title: "Nooit in AI", icon: Ban, items: rules.forbidden }
  ];

  return (
    <div className="tool">
      <div className="rules-tool">
        <div className="tool-panel is-soft rules-form no-print">
          <div className="rules-names">
            <label className="tool-field" htmlFor="rules-company">Bedrijf<input autoComplete="organization" id="rules-company" onChange={(event) => set({ company: event.target.value })} placeholder="Jouw bedrijf" value={input.company} /></label>
            <label className="tool-field" htmlFor="rules-owner">Wie beantwoordt vragen?<input id="rules-owner" onChange={(event) => set({ owner: event.target.value })} placeholder="Naam" value={input.owner} /></label>
          </div>

          <fieldset>
            <legend>Welke AI-tools zijn goedgekeurd?</legend>
            <div className="tool-chips">
              {toolOptions.map((tool) => {
                const active = input.tools.includes(tool);
                return (
                  <button aria-pressed={active} key={tool} onClick={() => set({ tools: active ? input.tools.filter((item) => item !== tool) : [...input.tools, tool] })} type="button">{tool}</button>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend>Wat mag erin?</legend>
            {(Object.keys(dataTypes) as DataKey[]).map((key) => (
              <div aria-label={dataTypes[key].label} className="rules-row" key={key} role="radiogroup">
                <span>{dataTypes[key].label}</span>
                <span className="rules-options">
                  {ruleOptions.map((option) => (
                    <label className={`is-${option.value}`} key={option.value}>
                      <input checked={input.data[key] === option.value} name={`rule-${key}`} onChange={() => set({ data: { ...input.data, [key]: option.value } })} type="radio" value={option.value} />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </span>
              </div>
            ))}
          </fieldset>

          <fieldset className="rules-checks">
            <legend>Controle</legend>
            <label><input checked={input.review === "always"} onChange={(event) => set({ review: event.target.checked ? "always" : "external" })} type="checkbox" /> Ook intern werk altijd nakijken</label>
            <label><input checked={input.disclose} onChange={(event) => set({ disclose: event.target.checked })} type="checkbox" /> Open zijn over chatbots en AI-beelden</label>
          </fieldset>
        </div>

        <article className="tool-panel rules-sheet print-area">
          <p className="section-kicker">{input.tools.length ? joinNames(input.tools) : "Nog geen tools goedgekeurd"}</p>
          <h2>{rules.title}</h2>
          <div className="rules-columns">
            {columns.map(({ icon: Icon, ...column }) => (
              <section className={`is-${column.key}`} key={column.key}>
                <h3><Icon aria-hidden="true" size={17} /> {column.title}</h3>
                <ul>{column.items.length ? column.items.map((item) => <li key={item}>{item}</li>) : <li>Niets gekozen</li>}</ul>
              </section>
            ))}
          </div>
          <h3 className="rules-agreements-title">Afspraken</h3>
          <ol>{rules.agreements.map((item) => <li key={item}>{item}</li>)}</ol>
        </article>
      </div>
      <div className="tool-actions no-print">
        <CopyButton label="Kopieer spelregels" text={rulesToText(input)} tool="ai-spelregels" />
        <PrintButton tool="ai-spelregels" />
        <TakeAlongButton prefill={{ software: input.tools.join(", "), question: "Ik heb AI-spelregels gemaakt met de gratis tool. We willen AI ook echt inzetten voor: " }} tool="ai-spelregels">
          Bespreek de volgende stap
        </TakeAlongButton>
      </div>
      <p className="tool-note">Een praktische basis, geen juridisch advies. Laat gevoelige of risicovolle toepassingen altijd toetsen.</p>
    </div>
  );
}

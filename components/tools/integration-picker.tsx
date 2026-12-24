"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { categoryIcons } from "@/components/tools/category-icons";
import { TakeAlongButton } from "@/components/tools/tool-actions";
import { categories, integrations, possibilities, type Category } from "@/content/integrations";
import { trackEvent } from "@/lib/analytics-consent";

const maxSelected = 7;

export function IntegrationPicker() {
  const [ids, setIds] = useState<string[]>(["microsoft-365", "moneybird", "hubspot"]);
  const selected = integrations.filter((item) => ids.includes(item.id));
  const ideas = possibilities(selected);
  const toggle = (id: string) => {
    setIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : current.length < maxSelected ? [...current, id] : current));
    trackEvent("tool_run", { tool: "koppelingen", software: id });
  };

  return (
    <div className="picker">
      <div className="picker-choices">
        {(Object.keys(categories) as Category[]).map((category) => (
          <fieldset key={category}>
            <legend>{categories[category]}</legend>
            <div className="tool-chips">
              {integrations.filter((item) => item.category === category).map((item) => {
                const active = ids.includes(item.id);
                return <button aria-pressed={active} disabled={!active && ids.length >= maxSelected} key={item.id} onClick={() => toggle(item.id)} type="button">{item.name}</button>;
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="orbit is-visible picker-orbit">
        <svg aria-hidden="true" className="orbit-lines" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="39" /><circle className="is-inner" cx="50" cy="50" r="24" />
          {selected.map((item, index) => {
            const angle = (index / selected.length) * 2 * Math.PI - Math.PI / 2;
            return <line key={item.id} x1="50" x2={(50 + 39 * Math.cos(angle)).toFixed(2)} y1="50" y2={(50 + 39 * Math.sin(angle)).toFixed(2)} />;
          })}
        </svg>
        <div className="orbit-core"><strong>M</strong><span>AI-systeem</span></div>
        {selected.map((item, index) => {
          const angle = (index / selected.length) * 2 * Math.PI - Math.PI / 2;
          const Icon = categoryIcons[item.category];
          return (
            <div className="orbit-node" key={item.id} style={{ left: `${(50 + 39 * Math.cos(angle)).toFixed(2)}%`, top: `${(50 + 39 * Math.sin(angle)).toFixed(2)}%` }}>
              <Icon aria-hidden="true" size={20} strokeWidth={1.8} /><span>{item.name}</span>
            </div>
          );
        })}
      </div>

      <div aria-live="polite" className="picker-ideas">
        <p className="section-kicker">Dit wordt mogelijk</p>
        {ideas.length ? (
          <ul>
            {ideas.map((idea) => (
              <li key={idea.title}><strong>{idea.title}</strong><span>{idea.from} <ArrowRight aria-hidden="true" size={14} /> {idea.to}</span></li>
            ))}
          </ul>
        ) : <p className="tool-empty">Kies de programma’s die je gebruikt.</p>}
        {selected.length ? (
          <TakeAlongButton prefill={{ software: selected.map((item) => item.name).join(", ") }} tool="koppelingen">Laat het zien in een demo</TakeAlongButton>
        ) : null}
      </div>
    </div>
  );
}

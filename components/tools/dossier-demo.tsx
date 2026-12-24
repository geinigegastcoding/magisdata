"use client";

import { useState } from "react";
import { CalendarDays, FileText, Link2, Mail, Plus, ReceiptText, Users, type LucideIcon } from "lucide-react";
import { CopyButton, TakeAlongButton } from "@/components/tools/tool-actions";
import { trackEvent } from "@/lib/analytics-consent";
import { buildDossier, customers, dossierToText, sourceIds, sources, type SourceId } from "@/lib/dossier";

const icons: Record<SourceId, LucideIcon> = { mail: Mail, offertes: FileText, facturen: ReceiptText, agenda: CalendarDays, crm: Users };
const nodes = sourceIds.map((id, index) => {
  const angle = (index / sourceIds.length) * 2 * Math.PI - Math.PI / 2;
  return { id, icon: icons[id], x: (50 + 38 * Math.cos(angle)).toFixed(2), y: (50 + 38 * Math.sin(angle)).toFixed(2) };
});

export function DossierDemo() {
  const [customerId, setCustomerId] = useState(customers[0].id);
  // Begin met één bron: zo zie je het dossier groeien bij elke bron die je aanzet.
  const [active, setActive] = useState<SourceId[]>(["offertes"]);
  const customer = customers.find((item) => item.id === customerId)!;
  const dossier = buildDossier(customer, active);
  const all = active.length === sourceIds.length;

  const change = (next: SourceId[]) => {
    setActive(next);
    trackEvent("tool_run", { tool: "klantdossier", sources: next.length });
  };

  return (
    <div className="tool">
      <div className="dossier-tool">
        <div className="tool-panel is-soft dossier-sources">
          <div aria-label="Wie belt er?" className="tool-chips" role="group">
            {customers.map((item) => (
              <button aria-pressed={item.id === customerId} key={item.id} onClick={() => setCustomerId(item.id)} type="button">{item.name}</button>
            ))}
          </div>

          <div aria-label="Bronnen" className="orbit is-visible dossier-orbit" role="group">
            <svg aria-hidden="true" className="orbit-lines" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="38" /><circle className="is-inner" cx="50" cy="50" r="24" />
              {nodes.map((node) => <line className={active.includes(node.id) ? "is-on" : undefined} key={node.id} x1="50" x2={node.x} y1="50" y2={node.y} />)}
            </svg>
            <div aria-hidden="true" className="orbit-core"><strong>{customer.initials}</strong><span>belt je</span></div>
            {nodes.map(({ id, icon: Icon, x, y }) => {
              const on = active.includes(id);
              return (
                <button aria-pressed={on} className="orbit-node" key={id} onClick={() => change(on ? active.filter((item) => item !== id) : [...active, id])} style={{ left: `${x}%`, top: `${y}%` }} type="button">
                  <Icon aria-hidden="true" size={20} strokeWidth={1.8} /><span>{sources[id].label}</span>
                </button>
              );
            })}
          </div>
          <button className="button-secondary focus-ring" onClick={() => change(all ? [] : [...sourceIds])} type="button">{all ? "Zet alles uit" : "Sluit alles aan"}</button>
        </div>

        <article aria-live="polite" className="tool-panel dossier-sheet">
          <p className="section-kicker">Voordat je opneemt</p>
          <h2>{customer.name}</h2>
          {dossier.lead ? (
            <blockquote key={dossier.lead.id + customer.id}><small>Begin zo</small>“{dossier.lead.opening}”</blockquote>
          ) : (
            <p className="tool-empty">{active.length ? "Hiermee weet je nog niet waar het gesprek over gaat." : "Nog niets aangesloten. Klik op een bron."}</p>
          )}

          {dossier.links.length ? (
            <ul className="dossier-links">
              {dossier.links.map((fact) => (
                <li key={customer.id + fact.id}>
                  <Link2 aria-hidden="true" size={18} />
                  <span><strong>{fact.text}</strong><small>{fact.needs.map((id) => sources[id].label).join(" + ")}</small></span>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="dossier-facts">
            {dossier.facts.map((fact) => {
              const Icon = icons[fact.needs[0]];
              return (
                <details key={customer.id + fact.id}>
                  <summary><Icon aria-hidden="true" size={18} /><span>{fact.text}</span><Plus aria-hidden="true" size={17} /></summary>
                  <p><strong>{fact.original?.title}</strong>{fact.original?.body}</p>
                </details>
              );
            })}
          </div>

          {dossier.missing.length && active.length ? (
            <p className="dossier-missing">Je weet nog niet {dossier.missing.map((id) => sources[id].missing).join(", ").replace(/, ([^,]*)$/, " en $1")}.</p>
          ) : null}
        </article>
      </div>

      <div className="tool-actions">
        <CopyButton label="Kopieer dossier" text={dossierToText(customer, dossier)} tool="klantdossier" />
        <TakeAlongButton prefill={{ question: "Ik heb de klantdossier-demo geprobeerd. Bij ons staat klantinformatie nu in: " }} tool="klantdossier">
          Laat het zien met onze software
        </TakeAlongButton>
      </div>
      <p className="tool-note">De klanten, berichten en bedragen zijn verzonnen.</p>
    </div>
  );
}

"use client";

import { useState } from "react";
import { CalendarDays, FileText, Link2, Mail, Plus, ReceiptText, Users, type LucideIcon } from "lucide-react";
import { CopyButton, TakeAlongButton } from "@/components/tools/tool-actions";
import { trackEvent } from "@/lib/analytics-consent";
import { buildDossier, customers, dossierToText, sourceIds, sources, type SourceId } from "@/lib/dossier";

const icons: Record<SourceId, LucideIcon> = { mail: Mail, offertes: FileText, facturen: ReceiptText, agenda: CalendarDays, crm: Users };

export function DossierDemo() {
  const [customerId, setCustomerId] = useState(customers[0].id);
  // Begin compleet: het dossier is meteen leesbaar, uitzetten laat zien wat je dan mist.
  const [active, setActive] = useState<SourceId[]>([...sourceIds]);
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

          <div aria-label="Bronnen" className="dossier-list" role="group">
            {sourceIds.map((id) => {
              const Icon = icons[id];
              const on = active.includes(id);
              return (
                <button aria-pressed={on} key={id} onClick={() => change(on ? active.filter((item) => item !== id) : [...active, id])} type="button">
                  <Icon aria-hidden="true" size={20} strokeWidth={1.8} /><span>{sources[id].label}</span><em aria-hidden="true">{on ? "Aangesloten" : "Uit"}</em>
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

"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { formatEuro } from "@/content/offer";
import { calculateMonthlySavings, paybackMonths } from "@/lib/ai-savings.mjs";

const decimal = new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 1 });

const fields = [
  { key: "requestsPerWeek", label: "Offertes en aanvragen per week", min: 1, max: 60, step: 1, format: String },
  { key: "minutesPerRequest", label: "Minuten handwerk per stuk", min: 5, max: 120, step: 5, format: (value: number) => `${value} min` },
  { key: "hourlyRate", label: "Waarde van een werkuur", min: 25, max: 150, step: 5, format: formatEuro },
  { key: "aiShare", label: "Deel dat AI voorbereidt (jouw aanname)", min: 10, max: 90, step: 5, format: (value: number) => `${value}%` }
] as const;

type Values = Record<(typeof fields)[number]["key"], number>;

export function AiCalculator({ pilotPrice }: { pilotPrice: number }) {
  const [values, setValues] = useState<Values>({
    requestsPerWeek: 10,
    minutesPerRequest: 45,
    hourlyRate: 60,
    aiShare: 50
  });
  const result = calculateMonthlySavings(values);
  const months = paybackMonths(pilotPrice, result.savedValue);

  return (
    <div className="calculator-shell">
      <div className="calculator-inputs">
        <div className="calculator-intro">
          <p className="section-kicker">Tijdsbesparing berekenen</p>
          <h2>Wat kost het handwerk rond je offertes?</h2>
          <p>
            Vul je eigen aantallen in. Je ziet hoeveel tijd er per maand vrij kan komen als AI een deel
            van het werk voorbereidt.
          </p>
        </div>

        {fields.map((field) => (
          <label className="range-field" htmlFor={`calculator-${field.key}`} key={field.key}>
            <span>
              <strong>{field.label}</strong>
              <output htmlFor={`calculator-${field.key}`}>{field.format(values[field.key])}</output>
            </span>
            <input
              aria-valuetext={field.format(values[field.key])}
              id={`calculator-${field.key}`}
              max={field.max}
              min={field.min}
              onChange={(event) => {
                const next = Number(event.target.value);
                setValues((current) => ({ ...current, [field.key]: next }));
              }}
              step={field.step}
              type="range"
              value={values[field.key]}
            />
          </label>
        ))}
      </div>

      <div aria-live="polite" className="calculator-result">
        <p className="result-label">Geschatte waarde per maand</p>
        <p className="calculator-total">{formatEuro(Math.round(result.savedValue))}</p>
        <div className="calculator-breakdown">
          <div>
            <span>Uren terug per maand</span>
            <strong>{decimal.format(result.savedHours)} uur</strong>
          </div>
          <div>
            <span>Handwerk nu per maand</span>
            <strong>{decimal.format(result.currentHours)} uur</strong>
          </div>
        </div>
        <p className="calculator-note">
          {months !== null && months <= 24
            ? `Een pilot vanaf ${formatEuro(pilotPrice)} is bij deze invoer ${months <= 1 ? "binnen een maand" : `na ongeveer ${decimal.format(months)} maanden`} terugverdiend in vrijgekomen tijd. `
            : "Bij deze aantallen is een pilot waarschijnlijk niet de beste eerste stap. "}
          Dit is een indicatie op basis van je eigen aannames, geen garantie.
        </p>
        <Link className="text-link" data-track-cta="calculator" href="/contact/">
          Toets dit in een gratis demo <ArrowRight aria-hidden="true" size={17} />
        </Link>
      </div>
    </div>
  );
}

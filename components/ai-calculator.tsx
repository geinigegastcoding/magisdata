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
  { key: "aiShare", label: "Deel dat AI overneemt (jouw schatting)", min: 10, max: 90, step: 5, format: (value: number) => `${value}%` }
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
          <h2>Hoeveel tijd krijg jij terug?</h2>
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
        <div className="calculator-bars">
          <div>
            <span>Nu</span>
            <i><b style={{ width: "100%" }} /></i>
            <strong>{decimal.format(result.currentHours)} uur</strong>
          </div>
          <div className="is-ai">
            <span>Met AI</span>
            <i><b style={{ width: `${100 - values.aiShare}%` }} /></i>
            <strong>{decimal.format(result.currentHours - result.savedHours)} uur</strong>
          </div>
        </div>
        <p className="calculator-note">
          {months === null || months > 24 ? null : (
            <strong>Pilot terugverdiend {months <= 1 ? "binnen een maand" : `in ongeveer ${decimal.format(months)} maanden`}.</strong>
          )}{" "}
          Indicatie op basis van je eigen invoer, geen garantie.
        </p>
        <Link className="text-link" data-track-cta="calculator" href="/contact/">
          Bespreek dit in een gratis demo <ArrowRight aria-hidden="true" size={17} />
        </Link>
      </div>
    </div>
  );
}

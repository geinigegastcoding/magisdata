"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics-consent";
import { takePrefill } from "@/lib/prefill";

type SubmissionState = "idle" | "submitting" | "success" | "error";

const formAction = "https://formspree.io/f/mgolbyvp";
const fieldClass = "focus-ring w-full border border-line-strong bg-cream px-4 py-3 text-base font-medium text-ink";
const labelClass = "grid gap-2 text-sm font-bold text-navy";

// De sleutels komen overeen met de links uit het prijsoverzicht, bijvoorbeeld /contact/#cursus.
const interests = {
  demo: "Gratis AI-Systeem Demo / Scan",
  pilot: "AI-Systeem Implementatie (pilot)",
  uitrol: "Volledige AI-Uitrol voor het team",
  cursus: "Inschrijving AI-Werkplek Praktijkcursus"
};

type Interest = keyof typeof interests;

export function ContactForm() {
  const [state, setState] = useState<SubmissionState>("idle");
  const [interest, setInterest] = useState<Interest>("demo");
  const softwareRef = useRef<HTMLInputElement>(null);
  const questionRef = useRef<HTMLTextAreaElement>(null);

  // Resultaat van een gratis tool, als de bezoeker dat zelf heeft meegenomen.
  useEffect(() => {
    const prefill = takePrefill();
    if (prefill?.software && softwareRef.current) softwareRef.current.value = prefill.software;
    if (prefill?.question && questionRef.current) questionRef.current.value = prefill.question;
  }, []);

  useEffect(() => {
    const applyHash = () => {
      const key = window.location.hash.slice(1);
      if (key in interests) setInterest(key as Interest);
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setState("submitting");

    try {
      const response = await fetch(formAction, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setState("success");
      trackEvent("generate_lead", { form_name: "contact", interest, page_path: "/contact/" });
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div aria-live="polite" className="mt-8 border border-blue/40 bg-blue-soft p-6" role="status">
        <CheckCircle2 aria-hidden="true" className="h-7 w-7 text-blue" />
        <h3 className="mt-4 text-xl font-semibold text-navy">Bedankt voor je aanvraag</h3>
        <p className="mt-3 text-sm leading-7 text-muted">
          Je bericht is verstuurd. We reageren op werkdagen binnen een werkdag met een voorstel voor een moment.
        </p>
      </div>
    );
  }

  return (
    // action en method zorgen dat het formulier ook zonder JavaScript werkt.
    <form action={formAction} aria-labelledby="contact-form-title" className="mt-8 grid gap-5" method="POST" onSubmit={handleSubmit}>
      <input name="_subject" type="hidden" value={`Aanvraag via magisdata.nl: ${interests[interest]}`} />
      <label className={labelClass} htmlFor="contact-interest">
        Waar gaat je aanvraag over?
        <select
          className={fieldClass}
          id="contact-interest"
          name="onderwerp"
          onChange={(event) => setInterest(event.target.selectedOptions[0].dataset.key as Interest)}
          value={interests[interest]}
        >
          {Object.entries(interests).map(([key, label]) => <option data-key={key} key={key} value={label}>{label}</option>)}
        </select>
      </label>
      <div className="grid gap-5 md:grid-cols-2">
        <label className={labelClass} htmlFor="contact-name">
          Naam
          <input autoComplete="name" className={fieldClass} id="contact-name" name="naam" required type="text" />
        </label>
        <label className={labelClass} htmlFor="contact-email">
          E-mail
          <input autoComplete="email" className={fieldClass} id="contact-email" name="email" required type="email" />
        </label>
        <label className={labelClass} htmlFor="contact-company">
          Bedrijf
          <input autoComplete="organization" className={fieldClass} id="contact-company" name="bedrijf" required type="text" />
        </label>
        <label className={labelClass} htmlFor="contact-phone">
          <span>Telefoon <span className="font-medium text-muted">(optioneel)</span></span>
          <input autoComplete="tel" className={fieldClass} id="contact-phone" name="telefoon" type="tel" />
        </label>
      </div>
      <label className={labelClass} htmlFor="contact-software">
        <span>Welke software gebruik je nu? <span className="font-medium text-muted">(optioneel)</span></span>
        <input className={fieldClass} id="contact-software" name="software" ref={softwareRef} placeholder="Bijv. Outlook, Moneybird, HubSpot, Excel" type="text" />
      </label>
      <label className={labelClass} htmlFor="contact-question">
        Welk werk komt elke week terug?
        <textarea className={`${fieldClass} min-h-32`} id="contact-question" name="vraag" ref={questionRef} placeholder="Bijv. zo’n 10 offertes per week, uitgetypt vanuit notities" required />
      </label>
      {state === "error" ? (
        <p aria-live="assertive" className="border border-line-strong bg-peach px-4 py-3 text-sm font-semibold text-navy" role="alert">
          Versturen lukte niet. Probeer het opnieuw of mail naar <span className="font-bold">contact<span>@</span>magisdata.nl</span>.
        </p>
      ) : null}
      <button className="button-primary focus-ring disabled:cursor-wait disabled:opacity-70" data-track-cta="contact-form" disabled={state === "submitting"} type="submit">
        {state === "submitting" ? "Bezig met versturen..." : interest === "cursus" ? "Vraag inschrijving aan" : "Vraag gratis demo aan"}
        {state !== "submitting" ? <ArrowRight aria-hidden="true" size={17} /> : null}
      </button>
      <p className="text-xs leading-6 text-muted">
        We gebruiken je gegevens alleen om op je aanvraag te reageren. Deel hier geen vertrouwelijke klantgegevens.
      </p>
    </form>
  );
}

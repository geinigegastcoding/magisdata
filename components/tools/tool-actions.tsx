"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Printer } from "lucide-react";
import { trackEvent } from "@/lib/analytics-consent";
import { savePrefill, type Prefill } from "@/lib/prefill";

export function CopyButton({ text, tool, label = "Kopieer" }: { text: string; tool: string; label?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2200);
    return () => window.clearTimeout(timer);
  }, [state]);

  return (
    <button
      className="button-secondary focus-ring"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setState("copied");
          trackEvent("tool_copy", { tool });
        } catch {
          setState("failed");
        }
      }}
      type="button"
    >
      {state === "copied" ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
      <span aria-live="polite">{state === "copied" ? "Gekopieerd" : state === "failed" ? "Kopiëren lukt niet" : label}</span>
    </button>
  );
}

export function PrintButton({ tool }: { tool: string }) {
  return (
    <button
      className="button-secondary focus-ring"
      onClick={() => {
        trackEvent("tool_print", { tool });
        window.print();
      }}
      type="button"
    >
      <Printer aria-hidden="true" size={16} /> Print of pdf
    </button>
  );
}

/** Zet het resultaat klaar in het contactformulier en opent dat. */
export function TakeAlongButton({ prefill, tool, children }: { prefill: Prefill; tool: string; children: string }) {
  const router = useRouter();
  return (
    <button
      className="button-primary focus-ring"
      data-track-cta={`tool-${tool}`}
      onClick={() => {
        savePrefill(prefill);
        router.push("/contact/");
      }}
      type="button"
    >
      {children} <ArrowUpRight aria-hidden="true" size={17} />
    </button>
  );
}

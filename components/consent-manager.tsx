"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  loadAnalytics,
  readConsent,
  setConsent,
  trackEvent,
  type ConsentState
} from "@/lib/analytics-consent";
import { usePathname } from "next/navigation";

export function ConsentManager() {
  const pathname = usePathname();
  // null = nog niet uitgelezen; zo flitst de melding niet voorbij bij wie al gekozen heeft.
  const [choice, setChoice] = useState<ConsentState | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const savedChoice = readConsent();
    setChoice(savedChoice);
    if (savedChoice === "analytics_granted") {
      loadAnalytics();
    }

    const depthSent = new Set<number>();
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("[data-consent-open]")) {
        setSettingsOpen(true);
      }

      const trackedCta = target?.closest<HTMLElement>("[data-track-cta]");
      if (trackedCta) {
        trackEvent("cta_click", {
          location: trackedCta.dataset.trackCta ?? "page",
          label: trackedCta.textContent?.trim().slice(0, 80) ?? "contact"
        });
      }

      const contactLink = target?.closest<HTMLAnchorElement>('a[href^="tel:"], a[href^="mailto:"]');
      if (contactLink) {
        trackEvent("contact_click", {
          method: contactLink.href.startsWith("tel:") ? "phone" : "email"
        });
      }
    };
    const onScroll = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      if (available <= 0) return;
      const percentage = (window.scrollY / available) * 100;
      [50, 90].forEach((threshold) => {
        if (percentage >= threshold && !depthSent.has(threshold)) {
          depthSent.add(threshold);
          trackEvent("scroll_depth", { percent: threshold });
        }
      });
    };

    document.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  if (choice !== "unset" && !settingsOpen) {
    return null;
  }

  const choose = (state: Exclude<ConsentState, "unset">) => {
    setConsent(state);
    setChoice(state);
    setSettingsOpen(false);
  };

  return (
    <section aria-label="Cookievoorkeuren" className="fixed inset-x-3 bottom-3 z-[80] border border-line-strong bg-white p-4 shadow-card sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[25rem] sm:p-5">
      <h2 className="text-base font-semibold text-navy">Mogen we bezoeken meten?</h2>
      <p className="mt-1.5 text-sm leading-6 text-muted">
        Google Analytics laadt alleen als jij dat goed vindt.{" "}
        <Link className="focus-ring font-semibold text-blue hover:text-orange-dark" href="/privacybeleid/">
          Privacybeleid
        </Link>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {([["denied", "Weigeren"], ["analytics_granted", "Accepteren"]] as const).map(([state, label]) => (
          <button className="button-secondary focus-ring !min-h-11" key={state} onClick={() => choose(state)} type="button">
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}

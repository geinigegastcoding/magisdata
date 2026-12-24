"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Staat in de layout en kijkt na elke navigatie opnieuw, zodat geen pagina hem kan vergeten. */
export function ScrollObserver() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("has-scroll-reveal");

    const elements = document.querySelectorAll<HTMLElement>("[data-scroll-reveal]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10%", threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

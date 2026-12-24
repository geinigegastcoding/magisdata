"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Mobiel menu dat sluit na een keuze, met Escape en bij een klik ernaast. Zonder JavaScript werkt het als gewone <details>. */
export function MobileMenu({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const element = menu.current;
    if (!element) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!element.contains(target) || target.closest("a")) element.open = false;
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !element.open) return;
      element.open = false;
      element.querySelector("summary")?.focus();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return <details className="relative lg:hidden" ref={menu}>{children}</details>;
}

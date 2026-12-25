"use client";

import { useEffect } from "react";

/**
 * Attaches a one-shot IntersectionObserver to every `.finity-reveal` element.
 *
 * The document only becomes `finity-motion-ready` after this runs, so if JS
 * never loads the reveal styles never hide content. Reduced-motion users skip
 * the whole pass and keep the final state.
 */
export function useFinityReveals() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    root.classList.add("finity-motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );

    document
      .querySelectorAll<HTMLElement>(".finity-reveal")
      .forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      root.classList.remove("finity-motion-ready");
    };
  }, []);
}

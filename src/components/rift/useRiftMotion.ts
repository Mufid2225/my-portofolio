"use client";

import { useEffect } from "react";

/**
 * Shared motion setup for the Rift pages.
 *
 * Two jobs, both cheap:
 *  1. Attach an IntersectionObserver so `.rift-reveal` elements animate in once.
 *  2. Expose a scroll-progress hook for the sticky hero.
 *
 * Everything is skipped under `prefers-reduced-motion`, and the reveal class
 * only takes effect after `rift-motion-ready` is set, so content is never
 * hidden if JS fails.
 */
export function useRiftReveals() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("rift-motion-ready");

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

    // Reveals are queried here rather than at module scope so pages that mount
    // later still get observed.
    document.querySelectorAll<HTMLElement>(".rift-reveal").forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.classList.remove("rift-motion-ready");
    };
  }, []);
}

interface HeroMotionOptions {
  /** Element the progress is measured against (usually the tall journey wrapper). */
  target: React.RefObject<HTMLElement | null>;
  /** Element that receives `--progress`, `--departure` and `--pointer-*`. */
  host: React.RefObject<HTMLElement | null>;
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Drives the sticky hero.
 *
 * Scroll and pointer are both read as *targets*, then eased toward each frame.
 * Writing the eased value rather than the raw one is what makes the parallax
 * feel like a heavy camera move instead of a stiff jump — and it also smooths
 * the departure blur that `.rift-hero-copy` derives from `--progress`.
 *
 * The loop stops itself once everything has settled, so an idle hero costs
 * nothing. `--pointer-*` only moves for a real mouse; touch and coarse pointers
 * leave it at zero.
 */
export function useHeroMotion({ target, host }: HeroMotionOptions) {
  useEffect(() => {
    const journeyNode = target.current;
    const heroNode = host.current;
    if (!journeyNode || !heroNode) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Re-bound as non-nullable consts: the guard above narrows the originals,
    // but that narrowing does not carry into the nested frame callbacks.
    const journey: HTMLElement = journeyNode;
    const hero: HTMLElement = heroNode;

    let frame = 0;
    let progressTarget = 0;
    let progressValue = 0;
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerValueX = 0;
    let pointerValueY = 0;

    function tick() {
      progressValue += (progressTarget - progressValue) * 0.14;
      pointerValueX += (pointerTargetX - pointerValueX) * 0.08;
      pointerValueY += (pointerTargetY - pointerValueY) * 0.08;

      const settled =
        Math.abs(progressTarget - progressValue) < 0.001 &&
        Math.abs(pointerTargetX - pointerValueX) < 0.05 &&
        Math.abs(pointerTargetY - pointerValueY) < 0.05;

      if (settled) {
        progressValue = progressTarget;
        pointerValueX = pointerTargetX;
        pointerValueY = pointerTargetY;
      }

      hero.style.setProperty("--progress", progressValue.toFixed(4));
      hero.style.setProperty("--departure", clamp01((progressValue - 0.55) / 0.45).toFixed(4));
      hero.style.setProperty("--pointer-x", `${pointerValueX.toFixed(2)}px`);
      hero.style.setProperty("--pointer-y", `${pointerValueY.toFixed(2)}px`);

      frame = settled ? 0 : requestAnimationFrame(tick);
    }

    function schedule() {
      if (frame) return;
      frame = requestAnimationFrame(tick);
    }

    function readScroll() {
      const rect = journey.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      progressTarget = scrollable > 0 ? clamp01(-rect.top / scrollable) : 0;
      schedule();
    }

    function readPointer(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      pointerTargetX = (event.clientX / window.innerWidth - 0.5) * 26;
      pointerTargetY = (event.clientY / window.innerHeight - 0.5) * 18;
      schedule();
    }

    readScroll();
    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", readScroll);
    window.addEventListener("pointermove", readPointer, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", readScroll);
      window.removeEventListener("pointermove", readPointer);
    };
  }, [target, host]);
}

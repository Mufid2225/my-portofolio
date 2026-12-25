"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { FinityProject } from "@/lib/finity-data";

const CARD_SLOTS = [
  { dirX: -1.05, dirY: -0.78, tilt: -5, focusAt: 0.16 },
  { dirX: 1.05, dirY: 0.72, tilt: 4, focusAt: 0.28 },
  { dirX: 1.05, dirY: -0.74, tilt: 5, focusAt: 0.42 },
  { dirX: -1.05, dirY: 0.74, tilt: -4, focusAt: 0.56 },
  { dirX: -1.16, dirY: -0.14, tilt: -3, focusAt: 0.68 },
  { dirX: 1.16, dirY: 0.16, tilt: 3, focusAt: 0.78 },
];

export default function FinityWorkCards({ projects }: { projects: FinityProject[] }) {
  const stageRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const showcaseProjects = projects.slice(0, CARD_SLOTS.length);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    let rafId = 0;

    const clamp = (value: number, min: number, max: number) =>
      Math.min(max, Math.max(min, value));

    const update = () => {
      rafId = 0;
      if (reducedMotion || !desktopQuery.matches) {
        stage.style.removeProperty("--works-bg");
        stage.style.removeProperty("--works-ink");
        stage.style.removeProperty("--works-cta-bg");
        stage.style.removeProperty("--works-cta-ink");
        for (const card of cardRefs.current) {
          if (!card) continue;
          card.style.removeProperty("transform");
          card.style.removeProperty("opacity");
          card.style.removeProperty("filter");
          card.style.removeProperty("pointer-events");
        }
        if (titleRef.current) {
          titleRef.current.style.removeProperty("filter");
          titleRef.current.style.removeProperty("opacity");
        }
        return;
      }

      const rect = stage.getBoundingClientRect();
      const travel = Math.max(1, stage.offsetHeight - window.innerHeight);
      const progress = clamp(-rect.top / travel, 0, 1);

      // Smooth white (#fff) -> black (#000) transition between 35% and 88% scroll
      const darkPhase = clamp((progress - 0.35) / 0.53, 0, 1);
      const bgVal = Math.round(255 * (1 - darkPhase));
      const inkVal = Math.round(13 + 242 * darkPhase);
      stage.style.setProperty("--works-bg", `rgb(${bgVal}, ${bgVal}, ${bgVal})`);
      stage.style.setProperty("--works-ink", `rgb(${inkVal}, ${inkVal}, ${inkVal})`);
      stage.style.setProperty("--works-cta-bg", `rgb(${inkVal}, ${inkVal}, ${inkVal})`);
      stage.style.setProperty("--works-cta-ink", `rgb(${bgVal}, ${bgVal}, ${bgVal})`);

      // Softly fade title near the very end as it hands off to Services
      if (titleRef.current) {
        const endFade = clamp((progress - 0.84) / 0.16, 0, 1);
        titleRef.current.style.opacity = String(1 - endFade * 0.55);
      }

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const slot = CARD_SLOTS[index];
        if (!slot) return;

        const delta = (progress - slot.focusAt) / 0.25;
        if (delta < -1.15 || delta > 1.2) {
          card.style.opacity = "0";
          card.style.pointerEvents = "none";
          return;
        }

        const isApproaching = delta < 0;
        const opacity = isApproaching
          ? clamp(1 + delta * 0.9, 0, 1)
          : clamp(1 - delta * 0.88, 0, 1);
        const scale = isApproaching
          ? 0.45 + (1 + delta) * 0.55
          : 1 + delta * 0.48;
        const spread = isApproaching
          ? 16 + (1 + delta) * 14
          : 30 + delta * 26;

        const tx = slot.dirX * spread;
        const ty = slot.dirY * (spread * 0.82);

        card.style.opacity = opacity.toFixed(3);
        card.style.pointerEvents = opacity > 0.25 ? "auto" : "none";
        card.style.transform = `translate3d(${tx.toFixed(2)}vw, ${ty.toFixed(2)}vh, 0) scale(${scale.toFixed(3)}) rotate(${slot.tilt}deg)`;
      });
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [showcaseProjects.length]);

  return (
    <section ref={stageRef} className="finity-selected__stage">
      <div className="finity-selected__sticky">
        <h2 ref={titleRef} className="finity-display finity-selected__title px-6">
          Selected work
        </h2>

        <div className="finity-selected__cards">
          {showcaseProjects.map((project, index) => (
            <Link
              key={project.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              href={`/finity/works/${project.id}`}
              className="finity-selected__card group"
            >
              <span className="relative block aspect-[4/5] w-full overflow-hidden rounded-xl bg-black shadow-[0_28px_70px_-18px_rgba(0,0,0,0.45)]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 46vw, 240px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <span className="finity-label absolute bottom-3 left-3 rounded bg-black/60 px-2.5 py-1 text-white">
                {project.title}
              </span>
            </Link>
          ))}
        </div>

        <div ref={ctaRef} className="finity-selected__cta">
          <Link href="/finity/works" className="finity-pill finity-selected__pill">
            View works <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

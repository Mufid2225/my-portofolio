# Finity Black-Hole Hero Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Adapt the Studio Finity reference's scroll-driven hero: a monochrome starfield and orbiting light converge toward a dark center while the headline softens and disappears.

**Architecture:** Keep the existing server-rendered Finity home page and add a small client-only hero motion component, mounted only on `/finity`. Use scroll progress and CSS transforms/opacity/filter, with CSS-created star/orbit layers, so no external source, asset, dependency, canvas, or WebGL is needed. Reduced-motion users see a stable hero and no scroll choreography.

**Tech Stack:** Next.js 16.4.6 App Router, React 19, TypeScript strict, CSS, existing `useEffect`/DOM APIs.

## Global Constraints

- Finity styles remain scoped under `.finity`; Classic and Rift remain untouched.
- Do not copy Studio Finity source code, assets, logo, or copy; adapt the observed behavior.
- Do not add dependencies or assets.
- No `any` types or deprecated Next.js APIs.
- Respect `prefers-reduced-motion`; no continuous animation loop.
- Preserve existing dirty/user-authored changes; do not commit or push.
- Run `bun run lint` and `bun run build`.

---

## File Structure

- Modify `src/app/(finity)/finity/page.tsx`: replace only the current hero's static visual markup with the focused hero component; retain the heading and copy.
- Create `src/components/finity/FinityBlackHoleHero.tsx`: client component that maps the hero's scroll progress to a CSS custom property, with reduced-motion handling.
- Modify `src/app/finity.css`: add hero-scoped layers and scroll-progress states. Existing `.finity-stars` and `.finity-grain` remain available to other Finity sections.
- Do not change the global layout, shared reveal hook, other route groups, or project data.

### Task 1: Implement scroll-driven hero motion

**Files:**
- Create: `src/components/finity/FinityBlackHoleHero.tsx`
- Modify: `src/app/(finity)/finity/page.tsx`
- Modify: `src/app/finity.css`

**Interfaces:**
- Produces a default-exported `FinityBlackHoleHero` component containing the hero section and existing headline/profile line.
- Consumes `finityProfile` and the current `.finity-display`, `.finity-label` classes.
- CSS custom property `--finity-progress` ranges from `0` to `1`; CSS uses it for the hero scene only.

- [ ] **Step 1: Add the client component with a scroll listener**

The component uses a ref to its section and a passive window scroll listener. Compute normalized progress from the hero's viewport-relative position, clamp it to `[0, 1]`, and update only when the rounded value changes. On mount, skip setup when reduced motion is requested; otherwise set a `data-motion="ready"` marker. Clean up the listener on unmount. Use `requestAnimationFrame` only to coalesce scroll events, and cancel any pending frame during cleanup. Do not add state that rerenders React on every scroll.

```tsx
"use client";

import { useEffect, useRef } from "react";
import { finityProfile } from "@/lib/finity-data";

export default function FinityBlackHoleHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!section || reduceMotion.matches) return;

    let frame = 0;
    let previousProgress = -1;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const travel = Math.max(section.offsetHeight - window.innerHeight, window.innerHeight * 0.7);
        const progress = Math.min(1, Math.max(0, -rect.top / travel));
        const rounded = Math.round(progress * 1000) / 1000;
        if (rounded === previousProgress) return;
        previousProgress = rounded;
        section.style.setProperty("--finity-progress", String(rounded));
      });
    };

    section.dataset.motion = "ready";
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      delete section.dataset.motion;
      section.style.removeProperty("--finity-progress");
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="finity-black-hole relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 text-center"
      aria-labelledby="finity-hero-title"
    >
      <div className="finity-black-hole__scene" aria-hidden="true">
        <div className="finity-black-hole__stars" />
        <div className="finity-black-hole__orbit" />
        <div className="finity-black-hole__core" />
      </div>
      <div className="finity-black-hole__copy relative z-10">
        <h1 id="finity-hero-title" className="finity-display text-[clamp(40px,9vw,140px)]">
          I build interfaces
          <br />
          that feel inevitable.
        </h1>
        <p className="finity-label mt-8 text-white/60">
          {finityProfile.name} — {finityProfile.role}
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add hero-only CSS for the black-hole illusion**

Create `.finity-black-hole` with the existing black/grain treatment; define an absolutely positioned scene, a CSS radial star layer and a single elliptical orbit/core. Use `--finity-progress` in `calc()` for a measured inward scale/rotation of the star/orbit scene, a center darkening aperture that expands to dominate the scene, and a small copy translation/opacity/filter transition toward the end of the scroll. Keep all transforms on the scene/copy layers rather than animating individual stars. Add `will-change` only while `data-motion="ready"` is present. Under `prefers-reduced-motion`, show the initial star/orbit composition with no transforms, blur, or transitions. Keep the CSS monochrome and avoid perpetual keyframes.

Purpose statement to keep adjacent to the CSS: “The scroll-driven inward orbit and fading headline turn the portfolio's opening into a deliberate transition, matching its black-hole reference without competing motion elsewhere.”

- [ ] **Step 3: Mount the hero in the Finity home route**

In `src/app/(finity)/finity/page.tsx`, import `FinityBlackHoleHero`, replace the existing `<section>` hero block, and leave the rest of the page untouched. Remove `finityProfile` from the home page import only if no longer used there.

- [ ] **Step 4: Verify implementation statically**

Run: `bun run lint`
Expected: zero errors.

Run: `bun run build`
Expected: compile and type checks pass; Finity static routes still generate.

- [ ] **Step 5: Browser verify the actual motion and fallbacks**

Use the already-running dev server at `/finity`; do not start another server. At desktop and 375px mobile widths, scroll through the hero and confirm the scene converges, the text fades/softens, no horizontal overflow occurs, and the following Selected Work section remains readable. Emulate `prefers-reduced-motion: reduce`, reload, and confirm the hero remains static and legible. Check browser console for errors. Classic and Rift are not part of this change and must remain unaffected.

## Self-review

- Scope is one visual subsystem and independently verifiable.
- No new dependency, media asset, or route is needed.
- The scroll value is bounded and DOM-written, avoiding per-scroll React renders.
- Main visual motion is scroll-bound, so no pause control is required for an endless animation; reduced-motion bypasses it.
- Verify no em dash is introduced in visible UI copy beyond the existing name/role separator if touching that line; preserve existing copy unless necessary.

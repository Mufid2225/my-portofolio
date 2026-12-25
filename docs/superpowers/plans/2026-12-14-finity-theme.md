# Finity Theme Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a third, independent `/finity` portfolio experience closely adapting Studio Finity's visual language, using the existing project data and English copy.

**Architecture:** New Next.js route group `(finity)` contains `layout.tsx` and `finity/*` routes. A scoped `src/app/finity.css` (rules under `.finity`, not a Tailwind entry) provides the design system. Components live in `src/components/finity/`; curated English content in `src/lib/finity-data.ts`. Project detail routes reuse `src/lib/data.ts` with `dynamicParams = false`.

**Tech Stack:** Next.js 16.4.6 App Router, React 19, TypeScript strict, Tailwind CSS v4 utilities, next/font (Instrument Serif + existing Inter), CSS transitions/IntersectionObserver (no animation dependency added).

## Global Constraints

- Do not modify `src/app/(classic)/**`, `src/app/(rift)/**`, `src/app/rift.css`, `src/components/rift/**`, or their output.
- All Finity CSS rules must be scoped under `.finity`.
- No `any` types; `unknown`/generics/explicit types only.
- No deprecated APIs: no `priority` on `<Image>`, no `asChild` on buttons, `params` is a Promise.
- Every `<Image>` gets `alt` and `sizes`.
- Content English only; no invented project facts, no Studio Finity logos/copy/assets.
- All animation respects `prefers-reduced-motion`.
- `bun run lint` and `bun run build` must pass.
- No commit or push until the user approves the exact diff and target branch.

---

### Task 1: Branch + shared Finity data module

**Files:**
- Create: `src/lib/finity-data.ts`

**Interfaces:**
- Consumes: `projects`, `Project`, `getProjectContent` from `@/lib/data`; `socialLinks`, `techStackItems` from `@/lib/data`; `en` from `@/locales/en.json`.
- Produces: `finityNav`, `finityServices`, `finityPrinciples`, `finityIndustries`, `finityProjectCategory`, `finityProjects`, `finityStats` — exact shapes below.

- [ ] **Step 1: Create branch from HEAD**

```bash
git switch -c design/finity
git status --short   # expect clean except ignored local files
```

- [ ] **Step 2: Write the data module**

```ts
import { getProjectContent, projects, socialLinks, techStackItems } from "@/lib/data";
import type { Project } from "@/lib/data";
import en from "@/locales/en.json";

export type FinityCategory = "Web" | "Desktop" | "AI" | "Tooling";

export interface FinityNavItem {
  label: string;
  href: string;
  description: string;
}

export const finityNav: FinityNavItem[] = [
  { label: "Works", href: "/finity/works", description: "Selected projects" },
  { label: "About", href: "/finity/about", description: "Background and principles" },
  { label: "Contact", href: "/finity/contact", description: "Start a conversation" },
];

export interface FinityService {
  index: string;
  title: string;
  body: string;
  bullets: string[];
}

export const finityServices: FinityService[] = [
  {
    index: "01",
    title: "Frontend Engineering",
    body: "I build interfaces that stay clear and fast as they grow — typed, responsive, and shipped without dead weight.",
    bullets: ["Next.js & React", "TypeScript", "Performance budgets"],
  },
  {
    index: "02",
    title: "Product UI",
    body: "Screens designed as one system: shared tokens, honest states, and motion that explains instead of decorates.",
    bullets: ["Design systems", "Accessibility", "Motion"],
  },
  {
    index: "03",
    title: "Desktop Applications",
    body: "Electron products with native-feeling workflows, hardened lifecycles, and packaging that holds up in the field.",
    bullets: ["Electron", "SQLite", "E2E testing"],
  },
  {
    index: "04",
    title: "AI Integration",
    body: "Local-first assistants and agent tooling wired into real workflows, with privacy and cost kept in check.",
    bullets: ["Ollama & local models", "Tool calling", "Speech pipeline"],
  },
  {
    index: "05",
    title: "Tooling & Developer Experience",
    body: "Small tools that remove friction: TUI status lines, transcript dashboards, and reusable automation.",
    bullets: ["Node & Bun CLIs", "OpenCode plugins", "Automation"],
  },
];

export const finityPrinciples: string[] = [
  "The interface should disappear behind the work.",
  "Ship the small version, then earn the bigger one.",
  "Types are documentation that cannot rot.",
  "If a state is not designed, it is broken.",
  "Performance is a design decision, not a cleanup.",
  "Motion must explain something.",
  "Local-first beats cloud-first when privacy matters.",
  "Read the docs before writing the abstraction.",
];

export const finityIndustries: string[] = [
  "Web products",
  "Education",
  "Retail & MSME",
  "Travel",
  "Developer tooling",
  "AI agents",
];

export const finityProjectCategory: Record<string, FinityCategory> = {
  "project-1": "Web",
  "project-2": "Web",
  "project-4": "Desktop",
  "project-5": "Web",
  "project-6": "Tooling",
  "project-7": "AI",
  "project-8": "Web",
  "project-9": "Web",
  "project-10": "AI",
  "project-11": "Web",
  "project-12": "AI",
  "project-13": "Tooling",
};

export interface FinityProject {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  screenshots: string[];
  techStack: string[];
  category: FinityCategory;
  liveUrl: string | null;
  githubUrl: string | null;
}

function toFinityProject(project: Project): FinityProject {
  const content = getProjectContent(project, "en");
  return {
    id: project.id,
    title: project.title,
    description: content.description,
    longDescription: content.longDescription,
    image: project.image,
    screenshots: project.screenshots ?? [],
    techStack: project.techStack,
    category: finityProjectCategory[project.id] ?? "Web",
    liveUrl: project.liveUrl ?? null,
    githubUrl: project.githubUrl ?? null,
  };
}

export const finityProjects: FinityProject[] = projects.map(toFinityProject);

export const finityFeatured = finityProjects.filter((project) => project.category !== "Tooling");

export const finityProfile = {
  name: "Muhammad Mufid Arhaburrizky",
  shortName: "Mufid",
  role: "Frontend Developer",
  location: "Malang, East Java, Indonesia",
  statement: "I shape interfaces that feel inevitable.",
  intro: "Frontend developer exploring modern web and artificial intelligence.",
  email: socialLinks.email,
  socials: [
    { label: "GitHub", href: socialLinks.github },
    { label: "Telegram", href: socialLinks.telegram },
    { label: "Instagram", href: socialLinks.instagram },
    { label: "Spotify", href: socialLinks.spotify },
  ],
  about: {
    paragraphs: [en.about.p1, en.about.p2, en.about.p3],
    education: en.about.education,
    experience: en.about.experience,
    certificates: en.about.certificates,
  },
  stack: techStackItems,
};
```

- [ ] **Step 3: Typecheck the module**

Run: `bunx tsc --noEmit`
Expected: no errors from `src/lib/finity-data.ts`.

---

### Task 2: Scoped stylesheet and root wiring

**Files:**
- Create: `src/app/finity.css`
- Modify: `src/app/layout.tsx` (add `finity.css` import + Instrument Serif font variable)

**Interfaces:**
- Produces: CSS custom properties `--finity-display`, `--finity-body`, `--finity-ink`, `--finity-paper`, `--finity-muted`, `--finity-line`, `--finity-ease`; classes `finity`, `finity-display`, `finity-label`, `finity-pill`, `finity-reveal`, `finity-motion-ready`, `is-visible`; keyframes `finity-drift`, `finity-pulse`.

- [ ] **Step 1: Import font in root layout**

```tsx
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
```

Add `instrumentSerif.variable` to the `<html>` className alongside the existing variables. Add `import "./finity.css";` next to `./rift.css`.

- [ ] **Step 2: Write `src/app/finity.css`**

```css
/*
 * Finity theme — self-contained design system beside Classic and Rift.
 * Not a Tailwind entry: scoped properties/classes/keyframes only.
 * Every rule is namespaced under `.finity`.
 */

.finity {
  --finity-ink: #0d0d0d;
  --finity-paper: #ffffff;
  --finity-muted: #767676;
  --finity-soft: #f3efe8;
  --finity-line: rgba(13, 13, 13, 0.12);
  --finity-line-dark: rgba(255, 255, 255, 0.14);
  --finity-display: var(--font-instrument-serif), Georgia, "Times New Roman", serif;
  --finity-body: var(--font-inter), Arial, sans-serif;
  --finity-ease: cubic-bezier(0.22, 0.61, 0.36, 1);

  background: var(--finity-paper);
  color: var(--finity-ink);
  font-family: var(--finity-body);
  -webkit-font-smoothing: antialiased;
}

.finity-dark {
  background: #000;
  color: var(--finity-paper);
}

.finity-display {
  font-family: var(--finity-display);
  font-weight: 400;
  text-transform: uppercase;
  line-height: 0.92;
  letter-spacing: 0.01em;
  text-wrap: balance;
}

.finity-label {
  font-family: var(--finity-body);
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--finity-muted);
}

.finity-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  border-radius: 999px;
  background: var(--finity-ink);
  color: var(--finity-paper);
  padding: 0.9rem 1.4rem;
  font-size: 0.875rem;
  font-weight: 500;
  transition: transform 300ms var(--finity-ease), background-color 300ms var(--finity-ease);
}

.finity-pill:hover { transform: translateY(-2px); }
.finity-pill:focus-visible { outline: 2px solid var(--finity-ink); outline-offset: 4px; }

.finity-reveal {
  opacity: 1;
  transform: none;
}

.finity-motion-ready .finity-reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 700ms var(--finity-ease), transform 700ms var(--finity-ease);
}

.finity-motion-ready .finity-reveal.is-visible {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .finity-reveal,
  .finity-motion-ready .finity-reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

/* Static starfield: two gradient layers, no assets, no WebGL. */
.finity-stars {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    radial-gradient(1px 1px at 12% 24%, rgba(255, 255, 255, 0.75) 50%, transparent 51%),
    radial-gradient(1px 1px at 68% 12%, rgba(255, 255, 255, 0.6) 50%, transparent 51%),
    radial-gradient(1.5px 1.5px at 42% 61%, rgba(255, 255, 255, 0.5) 50%, transparent 51%),
    radial-gradient(1px 1px at 88% 47%, rgba(255, 255, 255, 0.45) 50%, transparent 51%),
    radial-gradient(1px 1px at 24% 82%, rgba(255, 255, 255, 0.4) 50%, transparent 51%);
  background-size: 100% 100%;
}

/* Fine grain from a tiny repeating radial. */
.finity-grain::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.08;
  background-image: radial-gradient(rgba(255, 255, 255, 0.9) 0.5px, transparent 0.6px);
  background-size: 3px 3px;
}

@keyframes finity-drift {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes finity-pulse {
  0%, 100% { opacity: 0.35; }
  50% { opacity: 0.9; }
}

@media (prefers-reduced-motion: reduce) {
  .finity-drift { animation: none !important; }
}

.finity-drift { animation: finity-drift 7s var(--finity-ease) infinite; }
```

- [ ] **Step 3: Verify lint accepts the stylesheet import**

Run: `bun run lint`
Expected: 0 errors.

---

### Task 3: Motion scope and reveal hook

**Files:**
- Create: `src/components/finity/useFinityMotion.ts`
- Create: `src/components/finity/FinityMotionScope.tsx`

**Interfaces:**
- Consumes: DOM class `.finity-reveal`, `.finity-motion-ready`.
- Produces: `useFinityReveals(): void` in `useFinityMotion.ts`; `FinityMotionScope` (default-free named export) in `FinityMotionScope.tsx`. Later tasks import `{ FinityMotionScope } from "@/components/finity/FinityMotionScope"`.

- [ ] **Step 1: Write the hook**

```ts
"use client";

import { useEffect } from "react";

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

    document.querySelectorAll<HTMLElement>(".finity-reveal").forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.classList.remove("finity-motion-ready");
    };
  }, []);
}
```

- [ ] **Step 2: Create the scope wrapper in its own file**

`src/components/finity/FinityMotionScope.tsx`:

```tsx
"use client";

import { useFinityReveals } from "./useFinityMotion";

export function FinityMotionScope({ children }: { children: React.ReactNode }) {
  useFinityReveals();
  return <>{children}</>;
}
```

Keep `useFinityMotion.ts` free of JSX so it stays a plain hook module.

- [ ] **Step 3: Typecheck**

Run: `bunx tsc --noEmit`
Expected: no errors.

---

### Task 4: Floating navigation and shell

**Files:**
- Create: `src/components/finity/FinityNav.tsx`
- Create: `src/app/(finity)/layout.tsx`

**Interfaces:**
- Consumes: `finityNav` from `@/lib/finity-data`.
- Produces: `FinityNav` default export; layout renders `<div className="finity ...">` and `<FinityNav />`.

- [ ] **Step 1: Write `FinityNav.tsx`**

```tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { finityNav } from "@/lib/finity-data";

const thumbnails = ["/projects/sipena/sipena.webp", "/profile/avatar.webp", "/projects/kasir-app/1login-page.webp"];

export default function FinityNav() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="fixed inset-x-0 top-3 z-50 flex justify-center px-4">
      <button
        ref={toggleRef}
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="grid h-[54px] w-[54px] place-items-center rounded-full bg-[#2b2b2b]/90 text-white shadow-lg backdrop-blur-sm transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {open ? <span aria-hidden="true" className="text-lg leading-none">×</span> : <span aria-hidden="true" className="space-y-1"><i className="block h-px w-4 bg-current" /><i className="block h-px w-4 bg-current" /></span>}
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="fixed left-1/2 top-3 w-[min(100%,460px)] -translate-x-1/2 rounded-2xl border border-white/25 bg-[#8f8f8f]/80 p-2 shadow-2xl backdrop-blur-xl"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-center justify-between rounded-xl bg-[#1b1b1b] px-5 py-4 text-white">
            <span className="finity-display text-2xl normal-case">Mufid<span className="italic">.</span></span>
            <button type="button" aria-label="Close navigation menu" onClick={() => { setOpen(false); toggleRef.current?.focus(); }} className="text-lg leading-none">×</button>
          </div>
          <ul className="mt-2">
            {finityNav.map((item, index) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="flex items-center gap-4 border-t border-white/20 px-3 py-2.5 text-white transition-colors hover:bg-white/10">
                  <span className="relative h-12 w-20 shrink-0 overflow-hidden rounded-md bg-black">
                    <Image src={thumbnails[index]} alt="" fill sizes="80px" className="object-cover" />
                  </span>
                  <span className="text-[15px] font-medium">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/finity/contact" onClick={() => setOpen(false)} className="mt-2 block rounded-xl bg-[#0d0d0d] px-5 py-4 text-center text-sm font-medium text-white">Contact Us</Link>
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Write the layout**

```tsx
import type { Metadata } from "next";
import FinityNav from "@/components/finity/FinityNav";

export const metadata: Metadata = {
  title: { default: "Mufid — Portfolio", template: "%s | Mufid" },
  description: "Portfolio of Muhammad Mufid Arhaburrizky — frontend engineering, desktop applications, and local-first AI.",
  alternates: { canonical: "/finity" },
};

export default function FinityLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="finity min-h-screen">{/* nav is fixed and shared */}<FinityNav />{children}</div>;
}
```

- [ ] **Step 3: Build to verify the shell compiles**

Run: `bun run build`
Expected: compile succeeds (new routes may be empty yet).

---

### Task 5: Home page

**Files:**
- Create: `src/components/finity/FinitySection.tsx` (shared section label/header primitives)
- Create: `src/components/finity/FinityWorkCards.tsx`
- Create: `src/app/(finity)/finity/page.tsx`

**Interfaces:**
- Consumes: `finityProjects`, `finityFeatured`, `finityServices`, `finityProfile`, `finityNav`; `FinityMotionScope`.
- Produces: home route at `/finity`.

- [ ] **Step 1: Write `FinitySection.tsx`**

```tsx
import type { ReactNode } from "react";

export function FinitySectionHeader({ index, title, aside }: { index: string; title: string; aside?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-white/15 pb-4">
      <span className="finity-label text-white/50">{index}</span>
      <span className="finity-display text-[clamp(34px,5vw,84px)] text-white">{title}</span>
      <span className="finity-label text-white/50">{aside ?? ""}</span>
    </div>
  );
}
```

`ReactNode` stays imported only if another primitive uses it in the final file; the header above is the only export, so drop the unused import in the final version.

- [ ] **Step 2: Write `FinityWorkCards.tsx`**

```tsx
import Image from "next/image";
import Link from "next/link";

interface CardProject { id: string; title: string; image: string; category: string; }

const positions = [
  "col-span-6 col-start-1 md:col-span-3 md:col-start-1",
  "col-span-6 col-start-1 mt-6 md:col-span-3 md:col-start-4 md:mt-24",
  "col-span-6 col-start-1 mt-6 md:col-span-4 md:col-start-2 md:mt-10",
  "col-span-6 col-start-1 mt-6 md:col-span-3 md:col-start-8 md:mt-32",
];

const rotations = ["-rotate-3", "rotate-2", "rotate-1", "-rotate-2"];

export default function FinityWorkCards({ projects }: { projects: CardProject[] }) {
  return (
    <div className="grid grid-cols-6 gap-x-4 gap-y-10 px-6 md:grid-cols-12 md:px-16">
      {projects.slice(0, 4).map((project, index) => (
        <Link
          key={project.id}
          href={`/finity/works/${project.id}`}
          className={`finity-drift relative rounded-lg border border-black/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)] transition-transform duration-500 hover:rotate-0 hover:scale-[1.03] ${positions[index]} ${rotations[index]}`}
        >
          <span className="relative block aspect-[4/5] w-full overflow-hidden rounded-lg bg-black">
            <Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 30vw" className="object-cover" />
          </span>
          <span className="finity-label absolute bottom-3 left-3 text-white">{project.category}</span>
        </Link>
      ))}
    </div>
  );
}
```

- [ ] **Step 3: Write the home page**

```tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FinityMotionScope } from "@/components/finity/FinityMotionScope";
import { FinitySectionHeader } from "@/components/finity/FinitySection";
import FinityWorkCards from "@/components/finity/FinityWorkCards";
import { finityFeatured, finityProfile, finityServices } from "@/lib/finity-data";

export const metadata: Metadata = {
  title: "Home",
  description: finityProfile.intro,
};

export default function FinityHomePage() {
  return (
    <FinityMotionScope>
      <main className="overflow-clip">
        <section className="finity-dark finity-grain relative flex min-h-[100svh] items-center justify-center px-6 text-center">
          <div className="finity-stars" aria-hidden="true" />
          <div className="relative z-10">
            <h1 className="finity-display finity-reveal text-[clamp(44px,9vw,140px)]">
              I build interfaces that<br className="hidden sm:block" /> feel inevitable.
            </h1>
            <p className="finity-label mt-8 text-white/60">Muhammad Mufid Arhaburrizky — Frontend Developer</p>
          </div>
        </section>

        <section className="bg-white px-6 py-24 md:px-16">
          <h2 className="finity-display text-[clamp(44px,10vw,155px)]">Selected work</h2>
          <div className="mt-16">
            <FinityWorkCards projects={finityFeatured} />
          </div>
          <div className="mt-16 flex justify-center">
            <Link href="/finity/works" className="finity-pill">View works <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <section className="finity-dark px-6 py-24 md:px-16">
          <div className="text-white">
            <FinitySectionHeader index="02 / SERVICES" title="Our services" aside={`${finityServices.length} disciplines`} />
          </div>
          <div className="mt-14 divide-y divide-white/10">
            {finityServices.map((service) => (
              <article key={service.index} className="finity-reveal grid gap-6 py-10 md:grid-cols-[120px_1fr_1fr]">
                <span className="finity-label text-white/50">{service.index} / 0{finityServices.length}</span>
                <h3 className="finity-display text-[clamp(26px,3vw,40px)] text-white">{service.title}</h3>
                <div>
                  <p className="max-w-[46ch] text-[15px] leading-relaxed text-white/60">{service.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="finity-label text-white/40">{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="finity-dark relative px-6 pb-24 md:px-16">
          <div className="flex flex-col gap-8 border-t border-white/15 pt-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="finity-label text-white/50">Let&apos;s get started</p>
              <h2 className="finity-display mt-4 text-[clamp(40px,7vw,96px)] text-white">Contact us</h2>
            </div>
            <Link href="/finity/contact" className="finity-pill bg-white text-black hover:bg-[#e8e8e8]">Contact us <span aria-hidden="true">→</span></Link>
          </div>
          <div className="mt-12 flex items-center gap-6 border-t border-white/15 pt-6">
            <Image src="/profile/avatar.webp" alt="Portrait of Mufid" width={44} height={44} sizes="44px" className="rounded-full grayscale" />
            <span className="finity-label text-white/40">© 2026 Mufid — all rights reserved</span>
          </div>
        </section>
      </main>
    </FinityMotionScope>
  );
}
```

- [ ] **Step 4: Run dev and inspect the home page**

Run: `bun run dev`, open `http://localhost:3000/finity`.
Expected: hero, work cards, services, contact footer all render; no console errors.

---

### Task 6: Works index

**Files:**
- Create: `src/components/finity/FinityWorksList.tsx`
- Create: `src/app/(finity)/finity/works/page.tsx`

**Interfaces:**
- Consumes: `finityProjects`, `FinityCategory`.
- Produces: `/finity/works`.

- [ ] **Step 1: Write `FinityWorksList.tsx`**

```tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { FinityCategory, FinityProject } from "@/lib/finity-data";

const filters: Array<"All" | FinityCategory> = ["All", "Web", "Desktop", "AI", "Tooling"];

export default function FinityWorksList({ projects }: { projects: FinityProject[] }) {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const visible = active === "All" ? projects : projects.filter((project) => project.category === active);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter works by category">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={active === filter}
            onClick={() => setActive(filter)}
            className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${active === filter ? "border-black bg-black text-white" : "border-black/15 bg-white text-black hover:bg-black/5"}`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="mt-16 grid gap-x-6 gap-y-16 md:grid-cols-2">
        {visible.map((project) => (
          <Link key={project.id} href={`/finity/works/${project.id}`} className="group block">
            <span className="relative block aspect-[5/4] overflow-hidden rounded-xl bg-black/5">
              <Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            </span>
            <span className="mt-5 block text-[22px] font-medium tracking-tight">{project.title}</span>
            <span className="mt-3 flex flex-wrap gap-2">
              {[project.category, ...project.techStack.slice(0, 3)].map((tag) => (
                <span key={tag} className="rounded-full bg-black/[0.06] px-3 py-1 text-[12px] text-black/70">{tag}</span>
              ))}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Write the works page**

```tsx
import type { Metadata } from "next";
import { FinityMotionScope } from "@/components/finity/FinityMotionScope";
import FinityWorksList from "@/components/finity/FinityWorksList";
import { finityProjects } from "@/lib/finity-data";

export const metadata: Metadata = {
  title: "Works",
  description: "Selected projects by Muhammad Mufid Arhaburrizky across web, desktop, AI, and developer tooling.",
};

export default function FinityWorksPage() {
  return (
    <FinityMotionScope>
      <main className="bg-white px-6 pb-28 pt-24 md:px-16">
        <h1 className="finity-display finity-reveal text-center text-[clamp(52px,11vw,150px)]">Our works</h1>
        <div className="mt-16">
          <FinityWorksList projects={finityProjects} />
        </div>
      </main>
    </FinityMotionScope>
  );
}
```

- [ ] **Step 3: Verify route and filtering**

Run: dev server, open `/finity/works`, click filters.
Expected: grid filters correctly, no layout overflow at 375px width.

---

### Task 7: Work detail route

**Files:**
- Create: `src/components/finity/FinityWorkDetail.tsx`
- Create: `src/app/(finity)/finity/works/[id]/page.tsx`

**Interfaces:**
- Consumes: `finityProjects`, `FinityProject`.
- Produces: `/finity/works/[id]` with static params.

- [ ] **Step 1: Write `FinityWorkDetail.tsx`**

```tsx
import Image from "next/image";
import Link from "next/link";
import type { FinityProject } from "@/lib/finity-data";

export default function FinityWorkDetail({ project }: { project: FinityProject }) {
  return (
    <main className="bg-white pb-28">
      <section className="relative h-[62svh] min-h-[360px] w-full overflow-hidden bg-black">
        <Image src={project.image} alt={project.title} fill sizes="100vw" className="object-cover" />
      </section>

      <div className="px-6 pt-16 md:px-16">
        <h1 className="finity-display text-center text-[clamp(48px,10vw,140px)]">{project.title}</h1>

        <div className="mt-16 grid gap-10 md:grid-cols-[160px_1fr]">
          <span className="finity-label">About</span>
          <div>
            <p className="max-w-[62ch] text-[17px] leading-relaxed">{project.longDescription}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {project.techStack.map((tag) => (
                <span key={tag} className="rounded-full bg-black/[0.06] px-3 py-1 text-[12px]">{tag}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="finity-pill">Live site <span aria-hidden="true">↗</span></a>}
              {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="finity-pill bg-white text-black outline outline-1 outline-black/20">Source code <span aria-hidden="true">↗</span></a>}
            </div>
          </div>
        </div>

        {project.screenshots.length > 0 && (
          <div className="mt-24 grid gap-6 sm:grid-cols-2">
            {project.screenshots.map((src) => (
              <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-black/5">
                <Image src={src} alt={`${project.title} interface preview`} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
        )}

        <div className="mt-20 border-t border-black/10 pt-8">
          <Link href="/finity/works" className="finity-label text-black">← All works</Link>
        </div>
      </div>
    </main>
  );
}
```

- [ ] **Step 2: Write the detail route**

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FinityWorkDetail from "@/components/finity/FinityWorkDetail";
import { finityProjects } from "@/lib/finity-data";

interface PageProps { params: Promise<{ id: string }>; }

export const dynamicParams = false;

export function generateStaticParams() {
  return finityProjects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = finityProjects.find((item) => item.id === id);
  if (!project) return { title: "Work Not Found" };
  return { title: project.title, description: project.description, openGraph: { title: project.title, description: project.description, images: [{ url: project.image, alt: project.title }] } };
}

export default async function FinityWorkPage({ params }: PageProps) {
  const { id } = await params;
  const project = finityProjects.find((item) => item.id === id);
  if (!project) notFound();
  return <FinityWorkDetail project={project} />;
}
```

- [ ] **Step 3: Verify static generation**

Run: `bun run build`
Expected: `/finity/works/[id]` lists all 12 project ids in the build output; no dynamic-param errors.

---

### Task 8: About page

**Files:**
- Create: `src/components/finity/FinityAbout.tsx`
- Create: `src/app/(finity)/finity/about/page.tsx`

**Interfaces:**
- Consumes: `finityProfile`, `finityPrinciples`, `finityIndustries`.

- [ ] **Step 1: Write `FinityAbout.tsx`**

```tsx
import Image from "next/image";
import { finityIndustries, finityPrinciples, finityProfile } from "@/lib/finity-data";

export default function FinityAbout() {
  return (
    <div className="bg-white px-6 pb-28 md:px-16">
      <section className="pt-24">
        <p className="finity-label">About</p>
        <h1 className="finity-display mt-8 text-[clamp(48px,10vw,140px)]">
          To choose <span className="text-black/40">what takes form.</span>
        </h1>
      </section>

      <section className="mt-20 grid gap-10 md:grid-cols-[160px_1fr]">
        <span className="finity-label">Intro</span>
        <div className="max-w-[64ch] space-y-5 text-[17px] leading-relaxed">
          {finityProfile.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p className="text-black/50">{finityProfile.location}</p>
        </div>
      </section>

      <section className="mt-24">
        <span className="finity-label">Our ground rules</span>
        <ol className="mt-8 divide-y divide-black/10">
          {finityPrinciples.map((rule, index) => (
            <li key={rule} className="finity-reveal flex gap-6 py-3 text-[clamp(20px,2.6vw,38px)] leading-snug">
              <span className="finity-label w-8 shrink-0 text-black/40">{String(index + 1).padStart(3, "0")}</span>
              <span className="text-black/30">/</span>
              <span>{rule}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-24 grid gap-14 md:grid-cols-[1fr_1fr]">
        <div>
          <span className="finity-label">Expertise</span>
          <ul className="mt-6 space-y-2">
            {finityProfile.stack.map((tech) => <li key={tech.name} className="text-[clamp(18px,2vw,26px)]">{tech.name}</li>)}
          </ul>
        </div>
        <div>
          <span className="finity-label">Industries</span>
          <ul className="mt-6 space-y-2">
            {finityIndustries.map((industry) => <li key={industry} className="text-[clamp(18px,2vw,26px)]">{industry}</li>)}
          </ul>
        </div>
      </section>

      <section className="finity-dark relative mt-24 overflow-hidden rounded-xl p-8 md:p-14">
        <div className="finity-stars" aria-hidden="true" />
        <div className="relative z-10 grid gap-10 md:grid-cols-[1fr_140px] md:items-end">
          <div className="space-y-5 text-[16px] leading-relaxed text-white/70">
            {finityProfile.about.experience.map((item) => (
              <p key={item.company + item.period}><span className="text-white">{item.company}</span> — {item.role}, {item.period}. {item.summary}</p>
            ))}
            <p className="text-white">If you are building something that deserves the care, I would like to hear about it.</p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-center">
            <Image src="/profile/avatar.webp" alt="Portrait of Mufid" width={96} height={96} sizes="96px" className="rounded-full object-cover grayscale" />
            <span className="finity-display text-2xl text-white">Mufid.</span>
          </div>
        </div>
      </section>
    </div>
  );
}
```

- [ ] **Step 2: Write the about route**

```tsx
import type { Metadata } from "next";
import FinityAbout from "@/components/finity/FinityAbout";
import { FinityMotionScope } from "@/components/finity/FinityMotionScope";

export const metadata: Metadata = {
  title: "About",
  description: "Background, principles, and expertise of Muhammad Mufid Arhaburrizky.",
};

export default function FinityAboutPage() {
  return (
    <FinityMotionScope>
      <main><FinityAbout /></main>
    </FinityMotionScope>
  );
}
```

- [ ] **Step 3: Verify the page**

Run: dev server, open `/finity/about`.
Expected: all sections render; no text overflow.

---

### Task 9: Contact page

**Files:**
- Create: `src/app/(finity)/finity/contact/page.tsx`

**Interfaces:**
- Consumes: `finityProfile`.

- [ ] **Step 1: Write the contact route**

```tsx
import type { Metadata } from "next";
import { finityProfile } from "@/lib/finity-data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Muhammad Mufid Arhaburrizky.",
};

export default function FinityContactPage() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center bg-[#ededed] px-6 pb-24 pt-28 text-center">
      <p className="finity-display text-[clamp(34px,5vw,64px)]">Mufid.</p>
      <dl className="mt-12 space-y-8">
        <div>
          <dt className="finity-label">New inquiries</dt>
          <dd className="mt-2"><a href={`mailto:${finityProfile.email}`} className="text-[clamp(20px,2.4vw,30px)] font-medium hover:underline">{finityProfile.email}</a></dd>
        </div>
        <div>
          <dt className="finity-label">Social media</dt>
          <dd className="mt-2 flex flex-col gap-1">
            {finityProfile.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="text-[clamp(20px,2.4vw,30px)] font-medium hover:underline">{social.label}</a>
            ))}
          </dd>
        </div>
      </dl>
    </main>
  );
}
```

- [ ] **Step 2: Verify the page**

Run: dev server, open `/finity/contact`.
Expected: centered layout, working mailto and social links.

---

### Task 10: Final verification and review

**Files:** none.

- [ ] **Step 1: Lint**

Run: `bun run lint`
Expected: 0 errors, 0 warnings.

- [ ] **Step 2: Build**

Run: `bun run build`
Expected: compile + types pass; `/finity`, `/finity/works`, `/finity/works/[id]` (12 static ids), `/finity/about`, `/finity/contact` in route output.

- [ ] **Step 3: Verify Classic and Rift untouched**

Run: `git diff main --stat -- src/app/\(classic\) src/app/\(rift\) src/app/rift.css src/components/rift`
Expected: only files from this plan; no modifications to Classic or Rift.

- [ ] **Step 4: Responsive spot-check**

Run: dev server, check `/finity` and `/finity/works` at 360px, 768px, and 1440px.
Expected: no horizontal scrollbar, readable display type, cards stack cleanly.

- [ ] **Step 5: Report back with the exact diff and proposed branch**

Do not commit or push. Present `git status --short` and change summary for the user's explicit approval.

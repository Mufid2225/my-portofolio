# Finity Theme — Design Spec

Date: 2026-12-14
Status: Approved (design), pending implementation plan
Branch target: new branch created from `HEAD` (current `design/rift`) in an isolated worktree; local Rift changes already committed on `design/rift`.

## Goal

Add a third, fully independent portfolio experience that closely adapts the visual language and page composition of Studio Finity (studio-finity.com), while presenting Muhammad Mufid Arhaburrizky's own identity, projects, and content. Classic and Rift must remain untouched and unreachable from this theme except via shared underlying data.

Content language: **English only**.

## Non-goals

- Do not copy Studio Finity logos, brand name, star-orbit mark, photography, or copy.
- Do not add a backend, CMS, contact form, or authentication.
- Do not modify `(classic)` or `(rift)` routes, components, or styles.
- Do not add heavy WebGL or video assets. Reference texture is recreated in CSS.

## Architecture

Follow the established route-group pattern.

| Concern | Location |
|---|---|
| Route group | `src/app/(finity)/layout.tsx` |
| Routes | `src/app/(finity)/finity/page.tsx` |
| | `src/app/(finity)/finity/works/page.tsx` |
| | `src/app/(finity)/finity/works/[id]/page.tsx` |
| | `src/app/(finity)/finity/about/page.tsx` |
| | `src/app/(finity)/finity/contact/page.tsx` |
| Styles | `src/app/finity.css`, all rules namespaced under `.finity` (not a Tailwind entry) |
| Components | `src/components/finity/*` |
| Content | `src/lib/finity-data.ts` |

Routing rules:
- `generateStaticParams` over the shared `projects` dataset.
- `dynamicParams = false` on the detail page so `/finity/works/*` owns only its own params, mirroring both existing route groups.
- Detail params are a `Promise` (Next 16 contract).
- Metadata per route; canonical paths under `/finity`.

## Shared data

- Projects: `src/lib/data.ts` via `getProjectContent(project, "en")`.
- Social links: `socialLinks`.
- About copy: `src/locales/en.json` (`about.p1..p3`, education, experience, certificates).
- Tech stack: `techStackItems` / `skills`.
- Finity-only curation (nav labels, section copy, service list, project category tags) lives in `src/lib/finity-data.ts`. No invented facts.

## Shell

- **Floating nav**: centered 54px circular toggle at the top of the viewport. Opens a centered floating panel: wordmark row with close button, then one row per destination (Works, About, Contact) with a small thumbnail and label, plus a full-width "Contact us" pill. Escape closes; focus returns to the toggle; panel closes on click outside.
- **Footer**: small serif wordmark, large serif "LET'S GET STARTED", white pill "Contact us →", and a bottom row of social links.
- One shell component shared by every Finity route.

## Visual system

- Palette: `#000` hero/footer surface, `#fff` Works/About surface, ink `#0d0d0d`, muted `#767676`, hairlines `rgba(13,13,13,0.12)` / `rgba(255,255,255,0.12)`.
- Type: display serif — **Instrument Serif** via `next/font/google`, uppercase, tight leading; body Inter (already loaded). Small labels use Inter medium, uppercase, wide tracking, muted color. Display sizes use `clamp()` in a 68px–155px range.
- Texture: static CSS grain + starfield layer in the dark hero; no WebGL, no video.
- Identity mark: serif monogram "M." — not the reference's star mark.
- Motion: scroll reveal for display/lines, gentle hover float on project cards, 400–900ms transitions; all respect `prefers-reduced-motion`. CSS transitions/keyframes first; Motion only for the floating work cards and text reveals.

## Page composition

### Home
1. Hero: full-bleed dark starfield, centered uppercase serif statement (two lines), quiet secondary line.
2. Client/tech wall on white: the tech stack rendered as a muted wordmark grid.
3. "SELECTED WORK" display type on white with floating screenshot cards and a "View works →" pill.
4. "SERVICES" 01–05 numbered list: Frontend Engineering, Product UI, Desktop Applications, AI Integration, Tooling & Developer Experience. Each has a short body and 2–3 bullets.
5. Footer contact block.

### Works
- Display title + tech wall.
- Category filter chips: All, Web, Desktop, AI, Tooling. Filtering is client-side state.
- Two-column card grid: image, project title, category tags. Cards link to detail.

### Work detail
- Full-bleed hero screenshot.
- Large serif project title.
- About block with long description.
- Numbered feature list derived from the existing long description facets and tech stack (no fabricated features; labels are neutral: Stack, Features, Links).
- Screenshot gallery when `screenshots` exists.
- Live and GitHub links when present.

### About
- Hero statement (serif, capital).
- Intro paragraphs from `en.json`.
- Numbered principles list (original wording, not the reference's).
- Expertise list, industries list (technology, product, education, community), tech stack.
- Portrait + closing statement.

### Contact
- Minimal centered layout: label, email link, then GitHub, Telegram, Instagram, Spotify.

## Quality gates

- Responsive from 360px up; no horizontal overflow.
- Visible keyboard focus; descriptive `alt`; `sizes` on every `Image`.
- No `any`, no deprecated Next APIs, no `switch`-dependent design shortcuts.
- `bun run lint` and `bun run build` pass.

## Delivery

- Implementation in a new branch created from `HEAD`.
- No commit or push until the user reviews the exact content and target branch.

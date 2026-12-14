import { projects, socialLinks, type Project } from "@/lib/data";
import en from "@/locales/en.json";

/**
 * Content for the Rift design.
 *
 * Only the *visual language* is borrowed from the reference landing page.
 * Every word below belongs to this portfolio: identity, biography, real
 * projects, real skills, real contact channels.
 */

const nameParts = {
  first: "MUHAMMAD",
  last: "ARHABURRIZKY",
};

export const riftIdentity = {
  name: "Muhammad Mufid Arhaburrizky",
  firstName: nameParts.first,
  lastName: nameParts.last,
  /** Eyebrow above the hero title. */
  eyebrow: "FRONTEND DEVELOPER / AI EXPLORER",
  /** Second line under the hero title. */
  tagline: "MALANG, INDONESIA — OPEN TO WORK",
  role: "Frontend Developer / AI Explorer",
  location: "Malang, East Java — 07.97° S 112.63° E",
} as const;

/** Top-level navigation of the Rift pages. */
export const riftNav = [
  { href: "/rift", label: "Home" },
  { href: "/rift/projects", label: "Projects" },
  { href: "/rift/about", label: "About" },
] as const;

/** Numbered hero index — the portfolio's own table of contents. */
export const riftHeroIndex = [
  { num: "01", label: "SELECTED WORK", href: "#projects" },
  { num: "02", label: "ABOUT ME", href: "#about" },
  { num: "03", label: "CAPABILITIES", href: "#capabilities" },
  { num: "04", label: "PROJECT ARCHIVE", href: "#archive" },
] as const;

export const riftIntro = {
  chapter: "01 / SELECTED WORK",
  status: `${projects.length} PROJECTS`,
  eyebrow: "WHO IS BEHIND THIS PORTFOLIO",
  titleLead: "Building",
  titleAccent: "for",
  titleTrail: "the web.",
  body: en.about.p1,
  link: { label: "More about me", href: "/rift/about" },
  worldCaption: {
    kicker: "CURRENTLY EXPLORING",
    title: "Frontend, AI, and everything between.",
    sub: "NEXT.JS · TYPESCRIPT · TAILWIND CSS · PYTHON",
    atmosphere: "STATUS: OPEN TO WORK",
    origin: "BASED IN: MALANG, ID",
  },
  facts: [
    { num: "01", label: "WEB, DESKTOP, AND EXPERIMENTAL SYSTEMS" },
    { num: "02", label: "TWELVE PROJECTS SHIPPED AND FORKED" },
    { num: "03", label: "LOCAL-FIRST AI, NO CLOUD REQUIRED" },
  ],
} as const;

export const riftAbout = {
  chapter: "02 / ABOUT ME",
  status: "FRONTEND DEVELOPER",
  eyebrow: "MALANG, EAST JAVA, INDONESIA",
  titleLead: "Curious",
  titleAccent: "by",
  titleTrail: "default.",
  body: en.about.p2,
  copy: en.about.p3,
  figureLabel: ["MALANG, EAST JAVA", "OPEN TO WORK"],
  giantNumber: "002",
} as const;

export interface RiftCapability {
  num: string;
  title: string;
  eyebrow: string;
  heading: string;
  body: string;
  link: { label: string; href: string };
  visual: "web" | "desktop" | "ai";
}

export const riftCapabilities = {
  chapter: "03 / CAPABILITIES",
  status: "WHAT I ACTUALLY BUILD",
  eyebrow: "THREE PLACES I DO THE WORK",
  titleLead: "Where I",
  titleTrail: "do the work.",
} as const;

export const riftCapabilityItems: RiftCapability[] = [
  {
    num: "01",
    title: "Web Platforms",
    eyebrow: "NEXT.JS · REACT · TYPESCRIPT",
    heading: "Interfaces that hold up.",
    body: "Academic permit systems with multi-role auth, coffee-shop discovery, financial terminals, and curated AI directories. Server components, typed data layers, and layouts that survive real content.",
    link: { label: "See the projects", href: "/rift/projects" },
    visual: "web",
  },
  {
    num: "02",
    title: "Desktop & Electron",
    eyebrow: "ELECTRON · SQLITE · POWER SHELL",
    heading: "Apps that live on the machine.",
    body: "Point-of-sale desktops with atomic checkout, QRIS payments, shifts and receipts. Multi-workspace messaging built in Electron. Three.js office visualisers read from local transcripts.",
    link: { label: "Read the experience", href: "/rift/about" },
    visual: "desktop",
  },
  {
    num: "03",
    title: "AI Systems",
    eyebrow: "OLLAMA · ONNX · PIPER · WHISPER",
    heading: "Intelligence that stays local.",
    body: "Local-first voice assistants with custom wake-words, Indonesian speech synthesis, and long-term memory in SQLite. Telegram agents wired to calendars, docs, and market data.",
    link: { label: "See the AI work", href: "/rift/projects" },
    visual: "ai",
  },
];

/** Archive cards: real project thumbnails, not decorative stills. */
export const riftArchiveProjects: Project[] = projects.filter((p) => p.featured).slice(0, 2);

export const riftContact = {
  chapter: "05 / CONTACT",
  eyebrow: "LET'S CONNECT",
  titleLead: "Let's",
  titleAccent: "talk.",
  action: { label: "Send an email", href: `mailto:${socialLinks.email}` },
  channels: [
    { label: "EMAIL", value: socialLinks.email, href: `mailto:${socialLinks.email}` },
    { label: "GITHUB", value: "github.com/Mufid2225", href: socialLinks.github },
    { label: "TELEGRAM", value: `@${socialLinks.telegramUsername}`, href: socialLinks.telegram },
    { label: "INSTAGRAM", value: `@${socialLinks.instagramUsername}`, href: socialLinks.instagram },
  ],
  note: `${en.about.location} · AVAILABLE FOR INTERNSHIPS AND PROJECT WORK`,
} as const;

export const riftFooter = {
  brand: "MUFID // PORTFOLIO",
  copyright: "© 2026 MUHAMMAD MUFID ARHABURRIZKY.",
  returnLabel: "BACK TO TOP ↑",
} as const;

/** Static image credits — every asset is NASA public domain. */
export const riftImageCredits = [
  "NASA / ISS — Earth limb with airglow",
  "NASA / JPL — Trifid Nebula (Messier 20)",
  "NASA / JPL — Saturn A-Ring",
] as const;

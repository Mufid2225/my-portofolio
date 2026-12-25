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
    body:
      "I build interfaces that stay clear and fast as they grow — typed, responsive, and shipped without dead weight.",
    bullets: ["Next.js & React", "TypeScript", "Performance budgets"],
  },
  {
    index: "02",
    title: "Product UI",
    body:
      "Screens designed as one system: shared tokens, honest states, and motion that explains instead of decorates.",
    bullets: ["Design systems", "Accessibility", "Motion"],
  },
  {
    index: "03",
    title: "Desktop Applications",
    body:
      "Electron products with native-feeling workflows, hardened lifecycles, and packaging that holds up in the field.",
    bullets: ["Electron", "SQLite", "E2E testing"],
  },
  {
    index: "04",
    title: "AI Integration",
    body:
      "Local-first assistants and agent tooling wired into real workflows, with privacy and cost kept in check.",
    bullets: ["Ollama & local models", "Tool calling", "Speech pipeline"],
  },
  {
    index: "05",
    title: "Tooling & Developer Experience",
    body:
      "Small tools that remove friction: TUI status lines, transcript dashboards, and reusable automation.",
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

const finityProjectCategory: Record<string, FinityCategory> = {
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

export const finityFeatured: FinityProject[] = finityProjects.filter(
  (project) => project.category !== "Tooling",
);

export const finityProfile = {
  name: "Muhammad Mufid Arhaburrizky",
  shortName: "Mufid",
  role: "Frontend Developer",
  location: "Malang, East Java, Indonesia",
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
    experience: en.about.experience,
  },
  stack: techStackItems,
};

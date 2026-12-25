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
            className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
              active === filter
                ? "border-black bg-black text-white"
                : "border-black/15 bg-white text-black hover:bg-black/5"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="mt-16 grid gap-x-6 gap-y-16 md:grid-cols-2">
        {visible.map((project) => (
          <Link key={project.id} href={`/finity/works/${project.id}`} className="group block">
            <span className="relative block aspect-[5/4] overflow-hidden rounded-xl bg-black/5">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </span>
            <span className="mt-5 block text-[22px] font-medium tracking-tight">{project.title}</span>
            <span className="mt-3 flex flex-wrap gap-2">
              {[project.category, ...project.techStack.slice(0, 3)].map((tag) => (
                <span key={tag} className="rounded-full bg-black/[0.06] px-3 py-1 text-[12px] text-black/70">
                  {tag}
                </span>
              ))}
            </span>
          </Link>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-16 text-center text-[15px] text-black/50">No works in this category yet.</p>
      )}
    </div>
  );
}

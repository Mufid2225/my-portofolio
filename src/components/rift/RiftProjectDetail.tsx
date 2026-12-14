"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { getProjectContent, type Project } from "@/lib/data";

/**
 * Project record for the Rift design.
 *
 * The reference has no project detail page, so this borrows its vocabulary
 * instead: a full-bleed still with a caption block, a numbered index, hairline
 * spec rows, and a filmstrip of stills below. Framer Motion stays in the
 * toolkit because it is already a dependency; the motion is deliberately
 * restrained to match the reference's slow, quiet transitions.
 */
export function RiftProjectDetail({ project, index }: { project: Project; index: number }) {
  const content = getProjectContent(project, "en");
  const images = [project.image, ...(project.screenshots ?? [])];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") setCurrent((i) => (i === 0 ? images.length - 1 : i - 1));
      if (event.key === "ArrowRight") setCurrent((i) => (i === images.length - 1 ? 0 : i + 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [images.length]);

  const safeIndex = Math.min(current, images.length - 1);

  return (
    <article>
      {/* Full-bleed record still */}
      <section className="relative mx-0 h-[62svh] min-h-[380px] overflow-hidden md:mx-[2%]">
        <AnimatePresence mode="wait">
          <motion.div
            key={safeIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0"
          >
            <Image
              src={images[safeIndex]}
              alt={`${content.title} still ${safeIndex + 1}`}
              fill
              sizes="100vw"
              loading="eager"
              className="object-cover saturate-[0.8]"
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,#050c11_2%,#050c11aa_22%,transparent_70%),linear-gradient(90deg,#050c1177,transparent_55%)]" />

        {/* Caption block, bottom-left like the reference's world view */}
        <div className="absolute inset-x-6 bottom-8 z-10 md:inset-x-10 md:bottom-10">
          <p className="rift-label text-[9px] tracking-[0.18em] text-[#bed2d1]">
            RECORD {String(index + 1).padStart(3, "0")} / {project.techStack[0]?.toUpperCase()}
          </p>
          <h1 className="rift-display mt-3 max-w-[720px] text-[clamp(30px,4.6vw,64px)]">
            {content.title}
          </h1>
        </div>

        {/* Index + nav */}
        <div className="absolute right-6 top-24 z-10 flex flex-col items-end gap-3 md:right-10">
          <span className="rift-label rounded-full border border-[#c9ccc8]/40 px-3 py-1 text-[8px] tracking-[0.14em] text-[#c0cbca]">
            {safeIndex + 1} / {images.length}
          </span>
          {images.length > 1 && (
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous still"
                onClick={() => setCurrent((i) => (i === 0 ? images.length - 1 : i - 1))}
                className="grid h-10 w-10 place-items-center rounded-full border border-[#c9ccc8]/40 bg-[#050c11]/70 text-[var(--rift-paper)] transition-colors hover:bg-[var(--rift-paper)] hover:text-[#071016]"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next still"
                onClick={() => setCurrent((i) => (i === images.length - 1 ? 0 : i + 1))}
                className="grid h-10 w-10 place-items-center rounded-full border border-[#c9ccc8]/40 bg-[#050c11]/70 text-[var(--rift-paper)] transition-colors hover:bg-[var(--rift-paper)] hover:text-[#071016]"
              >
                →
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Specification block */}
      <section className="rift-chapter bg-[var(--rift-ink)] pb-24">
        <div className="rift-section-top">
          <span>FIELD RECORD / SPECIFICATION</span>
          <span className="flex items-center gap-2.5">
            <i className="rift-status-dot inline-block" />
            SIGNAL STABLE
          </span>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-[30%_70%]">
          <div className="space-y-8">
            <div>
              <p className="rift-label text-[9px] tracking-[0.2em] text-[#7f9499]">OVERVIEW</p>
              <p className="mt-4 max-w-[360px] text-[14px] leading-[1.9] text-[#95a3a7]">
                {content.description}
              </p>
            </div>

            {(project.liveUrl || project.githubUrl) && (
              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[49px] items-center gap-6 border border-[#a7aaa2] px-6 py-3 text-[10px] uppercase tracking-[0.24em] text-[var(--rift-paper)] transition-colors hover:bg-[var(--rift-paper)] hover:text-[#071016]"
                  >
                    LIVE SIGNAL <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[49px] items-center gap-6 border border-[#657176] px-6 py-3 text-[10px] uppercase tracking-[0.24em] text-[#95a3a7] transition-colors hover:border-[#a7aaa2] hover:text-[var(--rift-paper)]"
                  >
                    SOURCE COORDINATES <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            )}

            <Link
              href="/rift/projects"
              className="rift-label inline-flex items-center gap-3 text-[10px] tracking-[0.18em] text-[#95a3a7] transition-colors hover:text-[var(--rift-paper)]"
            >
              ← BACK TO THE ARCHIVE
            </Link>
          </div>

          <div>
            <p className="rift-label text-[9px] tracking-[0.2em] text-[#7f9499]">TECH STACK</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 border-y border-[var(--rift-line)] py-5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rift-label text-[10px] tracking-[0.12em] text-[var(--rift-paper)]"
                >
                  [{tech}]
                </span>
              ))}
            </div>

            <p className="rift-label mt-8 text-[9px] tracking-[0.2em] text-[#7f9499]">
              FULL_SPECIFICATION.md
            </p>
            <p className="mt-4 max-w-[640px] text-[14px] leading-[1.95] text-[#95a3a7]">
              {content.longDescription}
            </p>
          </div>
        </div>

        {/* Filmstrip */}
        {images.length > 1 && (
          <div className="mt-14">
            <p className="rift-label mb-4 text-[9px] tracking-[0.2em] text-[#7f9499]">
              FIELD RECORDINGS / {images.length} STILLS
            </p>
            <div className="flex gap-4 overflow-x-auto pb-3">
              {images.map((src, i) => (
                <button
                  key={src + i}
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-label={`View still ${i + 1}`}
                  aria-current={i === safeIndex}
                  className={`relative aspect-[1.6] w-40 shrink-0 overflow-hidden border transition-all ${
                    i === safeIndex
                      ? "border-[var(--rift-paper)] opacity-100"
                      : "border-[var(--rift-line)] opacity-45 hover:opacity-80"
                  }`}
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="160px"
                    className="object-cover saturate-[0.8]"
                  />
                  <span className="rift-label absolute left-2 top-1.5 text-[7px] tracking-[0.1em] text-[#dbe5e3]">
                    {String(i + 1).padStart(3, "0")}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </article>
  );
}

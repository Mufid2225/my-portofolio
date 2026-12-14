import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects, getProjectContent } from "@/lib/data";
import { RiftMotionScope } from "@/components/rift/RiftMotionScope";
import { RiftFooter } from "@/components/rift/RiftSections";

export const metadata: Metadata = {
  title: "The Archive",
  description:
    "Every charted project — academic systems, desktop point-of-sale, local-first AI, and experimental interfaces.",
};

export default function RiftProjectsPage() {
  return (
    <RiftMotionScope>
      <main className="overflow-clip pt-24">
        <section className="rift-chapter bg-[var(--rift-ink)] pb-24">
          <div className="rift-section-top">
            <span>THE VISUAL ARCHIVE</span>
            <span>{projects.length} RECORDS CHARTED</span>
          </div>

          <div className="mt-16 mb-14 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="rift-label text-[10px] tracking-[0.26em] text-[#a4afb0]">
                FIELD RECORDINGS / ALL SYSTEMS
              </p>
              <h1 className="rift-display rift-reveal mt-5 text-[clamp(42px,6vw,96px)]">
                The <span className="rift-serif text-[#a6b4b5]">archive.</span>
              </h1>
            </div>
            <p className="rift-label max-w-[300px] text-[9px] leading-[2] tracking-[0.14em] text-[#8d999b]">
              Twelve systems charted. Open any record for the full specification, the gallery, and
              the source coordinates.
            </p>
          </div>

          <div className="grid gap-x-9 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => {
              const content = getProjectContent(project, "en");
              return (
                <Link
                  key={project.id}
                  href={`/rift/projects/${project.id}`}
                  className="rift-reveal group block"
                >
                  <div className="relative aspect-[1.6] overflow-hidden border border-[var(--rift-line)]">
                    <Image
                      src={project.image}
                      alt={`${content.title} interface still`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover saturate-[0.75] transition-[transform,filter] duration-[800ms] group-hover:scale-[1.04] group-hover:saturate-100"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(0deg,#050c11dd,transparent_60%)]" />
                    <span className="rift-label absolute left-4 top-4 rounded-full border border-[#c9ccc8]/50 bg-[#050c11]/60 px-2.5 py-1 text-[8px] tracking-[0.14em] text-[#c0cbca]">
                      {String(index + 1).padStart(3, "0")}
                    </span>
                    <span className="absolute right-4 top-4 h-4 w-4 border-r border-t border-[#c5d6cc]/60 transition-colors group-hover:border-[var(--rift-accent)]" aria-hidden="true" />
                    <div className="absolute inset-x-4 bottom-4">
                      <p className="rift-label text-[9px] tracking-[0.18em] text-[#bed2d1]">
                        {project.techStack.slice(0, 3).join(" · ")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-b border-[var(--rift-line)] py-4">
                    <h2 className="text-[18px] text-[var(--rift-paper)] transition-colors group-hover:text-white">
                      {content.title}
                    </h2>
                    <span className="text-[16px] leading-none text-[var(--rift-paper)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                  <p className="rift-label mt-3 line-clamp-2 text-[9px] leading-[1.9] tracking-[0.12em] text-[#8d999b] normal-case">
                    {content.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
        <RiftFooter />
      </main>
    </RiftMotionScope>
  );
}

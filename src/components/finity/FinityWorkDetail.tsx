import Image from "next/image";
import Link from "next/link";
import type { FinityProject } from "@/lib/finity-data";

export default function FinityWorkDetail({ project }: { project: FinityProject }) {
  return (
    <main className="bg-white pb-28">
      <section className="relative flex h-[62svh] min-h-[360px] w-full items-center justify-center overflow-hidden bg-black p-6 md:p-16">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="100vw"
          className="object-contain"
        />
      </section>

      <div className="px-6 pt-16 md:px-16">
        <h1 className="finity-display text-center text-[clamp(44px,10vw,140px)]">
          {project.title}
        </h1>

        <div className="mt-16 grid gap-10 md:grid-cols-[160px_1fr]">
          <span className="finity-label">About</span>
          <div>
            <p className="max-w-[62ch] text-[17px] leading-relaxed">{project.longDescription}</p>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.techStack.map((tag) => (
                <span key={tag} className="rounded-full bg-black/[0.06] px-3 py-1 text-[12px]">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="finity-pill"
                >
                  Live site <span aria-hidden="true">↗</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="finity-pill bg-white text-black outline outline-1 outline-black/20 hover:bg-black/5"
                >
                  Source code <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {project.screenshots.length > 0 && (
          <div className="mt-24 grid gap-6 sm:grid-cols-2">
            {project.screenshots.map((src) => (
              <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-black/5">
                <Image
                  src={src}
                  alt={`${project.title} interface preview`}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}

        <div className="mt-20 border-t border-black/10 pt-8">
          <Link href="/finity/works" className="finity-label text-black">
            ← All works
          </Link>
        </div>
      </div>
    </main>
  );
}

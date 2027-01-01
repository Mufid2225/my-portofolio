"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { getProjectContent, projects, skills, type Project } from "@/lib/data";
import { featured, products, studies, tools } from "./Overview";
import { headline, intro, margin, resume } from "./Studio";
import ImageLightbox from "./ImageLightbox";

const title = "text-[clamp(46px,5.4vw,100px)] leading-none tracking-[-.06em]";
const wrap = margin + " pt-36 md:pt-40";

export function Archive() {
  const en = useLanguage().language === "en";
  const groups = [
    {
      name: en ? "Case Studies" : "Proyek",
      items: [...featured, ...products],
    },
    { name: en ? "Prototypes" : "Prototipe", items: studies },
    { name: en ? "Tools & experiments" : "Alat dan eksperimen", items: tools },
  ];
  return (
    <div className={wrap}>
      {groups.map(({ name, items }, i) => (
        <section className="mb-28" key={name}>
          {i === 0 ? (
            <h1 className={title}>{name}</h1>
          ) : (
            <h2 className={headline}>{name}</h2>
          )}
          <div className="mt-12 grid gap-x-5 gap-y-12 md:grid-cols-2">
            {items.map((p) => (
              <Link href={"/projects/" + p.id} key={p.id}>
                <div className="relative aspect-[1.5] overflow-hidden rounded-2xl bg-black/5">
                  <Image
                    src={p.image}
                    fill
                    sizes="(max-width:768px) 100vw, 50vw"
                    alt=""
                    className="object-cover object-top transition-transform duration-700 motion-safe:hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 text-2xl tracking-tight">{p.title}</h3>
                <p className="opacity-65">
                  {p.techStack.slice(0, 3).join(", ")}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function CaseStudy({ project: p }: { project: Project }) {
  const { language } = useLanguage();
  const en = language === "en";
  const content = getProjectContent(p, language);
  const next =
    projects[
      (projects.findIndex((item) => item.id === p.id) + 1) % projects.length
    ];
  return (
    <article className={wrap}>
      <h1 className={title + " break-words"}>{p.title}</h1>
      <p className={intro + " mt-8 max-w-[40ch]"}>{content.description}</p>
      <div className="my-12 flex flex-wrap items-end gap-8">
        <div className="max-w-xl">
          <h2 className="mb-2 text-xs tracking-wide opacity-60">TECH STACK</h2>
          {p.techStack.join(" · ")}
        </div>
        {p.githubUrl?.startsWith("https://") && (
          <a
            href={p.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            GitHub ↗
          </a>
        )}
        {p.liveUrl?.startsWith("https://") && (
          <a
            href={p.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            {en ? "Visit" : "Kunjungi"} ↗
          </a>
        )}
      </div>
      <ImageLightbox
        src={p.image}
        alt={p.title}
        sizes="100vw"
        className="relative block aspect-video w-full cursor-zoom-in overflow-hidden rounded-2xl bg-black/5"
      >
        <Image
          src={p.image}
          fill
          sizes="100vw"
          alt=""
          className="pointer-events-none object-contain"
        />
      </ImageLightbox>
      <p className="mx-auto my-16 max-w-3xl text-lg leading-relaxed tracking-tight md:text-xl">
        {content.longDescription}
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        {p.screenshots?.map((src, i) => (
          <ImageLightbox
            key={src}
            src={src}
            alt={p.title + " " + (i + 1)}
            sizes="(max-width:768px) 100vw, 50vw"
            className="relative block aspect-video w-full cursor-zoom-in overflow-hidden rounded-xl bg-black/5"
          >
            <Image
              src={src}
              fill
              sizes="(max-width:768px) 100vw, 50vw"
              alt=""
              className="pointer-events-none object-contain"
            />
          </ImageLightbox>
        ))}
      </div>
      <Link className={intro + " mt-24 block"} href={"/projects/" + next.id}>
        {next.title} →
      </Link>
    </article>
  );
}

export function Biography() {
  const {
    language,
    t: { about },
  } = useLanguage();
  const en = language === "en";
  return (
    <article className={wrap}>
      <h1 className={title + " text-center"}>
        {en ? "About Mufid" : "Tentang Mufid"}
      </h1>
      <div className="mx-auto my-16 grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_1.5fr]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
          <Image
            alt="Muhammad Mufid Arhaburrizky"
            src="/profile/avatar.webp"
            fill
            sizes="(max-width:768px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-6 text-xl">
          <h2 className={intro}>Muhammad Mufid Arhaburrizky</h2>
          <p>{about.p1}</p>
          <p>{about.p2}</p>
          {resume ? (
            <a
              className="inline-block underline underline-offset-4"
              href={resume}
              download
            >
              {about.downloadCv}
            </a>
          ) : (
            <span
              aria-disabled="true"
              title={en ? "CV is being prepared" : "CV sedang disiapkan"}
              className="inline-block cursor-not-allowed text-current/40"
            >
              {about.downloadCv}
            </span>
          )}
        </div>
      </div>
      <div className="mx-auto max-w-5xl space-y-8 text-lg">
        <h2 className={intro}>{en ? "Experience" : "Pengalaman"}</h2>
        {about.experience.map((job) => (
          <section key={job.company}>
            <h3>
              {job.company} · {job.role}
            </h3>
            <p className="opacity-60">{job.period}</p>
            <p className="mt-3">{job.summary}</p>
          </section>
        ))}
        <h2 className={intro}>{en ? "Education" : "Pendidikan"}</h2>
        {about.education.map((item) => (
          <div key={item.school}>
            {item.school} {item.major}
            <p className="opacity-60">{item.period}</p>
          </div>
        ))}
        <h2 className={intro}>Tech stack</h2>
        <p>{skills.join(" · ")}</p>
        <h2 className={intro}>{en ? "Certificates" : "Sertifikat"}</h2>
        {about.certificates.map((c) => (
          <ImageLightbox
            src={c.image}
            alt={c.name}
            sizes="100vw"
            key={c.image}
            className="block w-full cursor-zoom-in border-t border-black/15 pt-4 text-left"
          >
            {c.name} ↗ <span className="opacity-60">{c.desc}</span>
          </ImageLightbox>
        ))}
      </div>
    </article>
  );
}

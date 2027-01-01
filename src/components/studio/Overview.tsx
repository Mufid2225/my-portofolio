"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { projects, getProjectContent, type Project } from "@/lib/data";
import { headline, intro, margin, resume } from "./Studio";

function select(...ids: number[]) {
  return ids.map((id) => projects.find((p) => p.id === "project-" + id)!);
}
export const featured = select(14, 2, 15, 1, 10);
export const products = select(5);
export const studies = select(9, 16);
export const tools = select(7, 12, 13);
const labels = [
  "Product landing page",
  "Coffee discovery",
  "Koperasi siswa",
  "Education",
  "Local AI assistant",
];

function Carousel() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const dragged = useRef(false);
  const n = featured.length;
  const change = (d: number) => setIndex((i) => i + d);
  return (
    <section
      aria-label="Featured Work"
      className="overflow-hidden pt-14 md:pt-[116px]"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") change(1);
        if (e.key === "ArrowLeft") change(-1);
      }}
    >
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.42}
        dragMomentum={false}
        onDragStart={() => {
          dragged.current = true;
        }}
        onDragEnd={(_, info) => {
          if (Math.abs(info.offset.x) > 45 || Math.abs(info.velocity.x) > 350)
            change(info.offset.x < 0 ? 1 : -1);
          setTimeout(() => {
            dragged.current = false;
          }, 100);
        }}
        className="relative ml-6 h-[53svh] w-[calc(100%-44px)] touch-pan-y md:ml-10 md:h-[min(90svh,60vw)] md:w-[min(85vw,135svh)] xl:ml-[3.75vw]"
      >
        {Array.from({ length: n * 2 }, (_, k) => {
          const i = k % n,
            p = featured[i];
          const slot = ((((k - index + 3) % (2 * n)) + 2 * n) % (2 * n)) - 3;
          return (
            <motion.div
              key={k}
              initial={false}
              animate={{ x: `calc(${slot * 100}% + ${slot * 20}px)` }}
              transition={{
                duration: reduce || Math.abs(slot) >= 3 ? 0 : 0.82,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-0"
              aria-hidden={slot !== 0}
              inert={Math.abs(slot) > 1}
            >
              <Link
                href={"/projects/" + p.id}
                draggable={false}
                tabIndex={slot === 0 ? 0 : -1}
                onClick={(e) => {
                  if (dragged.current) e.preventDefault();
                }}
                className="group/slide relative grid size-full select-none place-items-center overflow-hidden rounded-2xl bg-zinc-900 text-white"
              >
                <div
                  className={`absolute inset-0 bg-[url(/weave.webp)] bg-cover ${["", "grayscale brightness-40", "sepia", "hue-rotate-150", "grayscale brightness-75"][i]}`}
                />
                <div
                  className={`relative aspect-[1.48] w-[99%] overflow-hidden rounded-[4%] border-[7px] border-solid border-[#141414] bg-black shadow-[0_24px_44px_#0009] transition-transform duration-700 motion-safe:group-hover/slide:scale-105 md:w-[55%] md:border-[12px] ${["-rotate-[17deg]", "rotate-6", "-rotate-6", "rotate-12", "-rotate-6"][i]}`}
                >
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    loading={slot === 0 ? "eager" : "lazy"}
                    draggable={false}
                    className="pointer-events-none object-cover object-top"
                  />
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-data-[frost=true]/studio:opacity-80 [mask-image:radial-gradient(ellipse,transparent_54%,black_105%)] bg-[url(/frost.webp)] bg-cover mix-blend-screen" />
                <div className="absolute bottom-10 left-6">
                  <p className="text-xl font-medium">{p.title}</p>
                  <p className="opacity-80">{labels[i]}</p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
      <div
        className={
          margin +
          " mt-10 flex items-center justify-center gap-3 md:justify-end"
        }
      >
        {[-1, 1].map((d) => (
          <button
            key={d}
            aria-label={d < 0 ? "Previous slide" : "Next slide"}
            onClick={() => change(d)}
            className={`grid size-10 cursor-pointer place-items-center rounded-full border border-current/20 transition hover:bg-current/10 ${d === 1 ? "order-last" : ""}`}
          >
            <span
              className={`size-2 border-current border-t-[1.5px] border-r-[1.5px] ${d === 1 ? "rotate-45" : "rotate-225"}`}
            />
          </button>
        ))}
        <div className="mx-2 flex gap-2 md:hidden">
          {featured.map((p, i) => (
            <button
              aria-label={p.title}
              key={p.id}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full bg-current transition-all ${((index % n) + n) % n === i ? "w-5" : "w-2 opacity-30"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Rows({ items }: { items: Project[] }) {
  const { language } = useLanguage();
  return (
    <div className="mt-14">
      {items.map((p) => (
        <Link
          href={"/projects/" + p.id}
          key={p.id}
          className="group/row grid items-center gap-5 border-t border-current/15 py-8 md:grid-cols-[1fr_1fr_auto]"
        >
          <h3 className="text-2xl tracking-tight transition-transform group-hover/row:translate-x-2 md:text-[2.4vw]">
            {p.title}
          </h3>
          <p className="leading-snug opacity-65">
            {getProjectContent(p, language).description}
          </p>
          <span className="hidden text-xl md:block">→</span>
        </Link>
      ))}
    </div>
  );
}

const caseStudyProjects = [...featured, ...products];
const galleryItems = caseStudyProjects.flatMap((project) => [
  { project, src: project.image },
  ...(project.screenshots ?? []).map((src) => ({ project, src })),
]);
const gallery = Array.from({ length: 4 }, (_, row) =>
  galleryItems.filter((_, index) => index % 4 === row),
);

function Playground() {
  const { language } = useLanguage();
  const reduce = useReducedMotion();
  return (
    <section id="playground" className="scroll-mt-24 pt-28">
      <h2>Playground</h2>
      <p className={intro + " mt-5 max-w-[22ch]"}>
        {language === "en"
          ? "A closer look at screens from my case studies."
          : "Lihat lebih dekat tampilan dari proyek pilihan."}
      </p>
      <div
        aria-hidden="true"
        className="relative mt-14 h-[65svh] overflow-hidden rounded-2xl"
      >
        {[0, 1, 2, 3].map((row) => (
          <motion.div
            key={row}
            initial={{ x: row % 2 ? "-50%" : "0%" }}
            animate={{ x: reduce ? "0%" : row % 2 ? "0%" : "-50%" }}
            transition={{
              repeat: Infinity,
              duration: 55 + row * 7,
              ease: "linear",
            }}
            className="flex w-max"
          >
            {[...gallery[row], ...gallery[row]].map(({ src }, i) => (
              <div
                key={i}
                className="relative mr-1 mb-1 aspect-[1.5] w-[max(27vw,240px)] overflow-hidden bg-zinc-900"
              >
                <Image
                  alt=""
                  src={src}
                  fill
                  sizes="(max-width:768px) 240px, 27vw"
                  quality={65}
                  loading="lazy"
                  className="object-cover"
                />
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default function Overview() {
  const { language, t } = useLanguage();
  const en = language === "en";
  return (
    <>
      <section className={margin + " pt-28 md:pt-[192px]"}>
        <h1 className={headline}>
          {en
            ? "Frontend developer building"
            : "Frontend developer dari Malang,"}
          <br className="hidden md:block" />{" "}
          {en ? "web apps and AI tools." : "fokus pada web dan AI."}
        </h1>
        {resume ? (
          <a
            href={resume}
            download
            className="mt-5 inline-flex items-center gap-2 text-lg opacity-60 hover:opacity-100 md:text-xl"
          >
            <span className="grid size-4 place-items-center rounded-full bg-current">
              <span className="text-xs text-white mix-blend-difference">↓</span>
            </span>
            {t.about.downloadCv}
          </a>
        ) : (
          <span
            aria-disabled="true"
            title={en ? "CV is being prepared" : "CV sedang disiapkan"}
            className="mt-5 inline-flex cursor-not-allowed items-center gap-2 text-lg opacity-40 md:text-xl"
          >
            <span className="grid size-4 place-items-center rounded-full bg-current">
              <span className="text-xs text-white mix-blend-difference">↓</span>
            </span>
            {t.about.downloadCv}
          </span>
        )}
      </section>
      <Carousel />
      <div className={margin}>
        <section className="pt-28">
          <h2>{en ? "More work" : "Proyek lainnya"}</h2>
          <p className={intro + " mt-5 max-w-[25ch]"}>
            {en
              ? "Explore the rest of my work in Case Studies."
              : "Lihat proyek lainnya di halaman Case Studies."}
          </p>
          <Link
            href="/projects"
            className="mt-7 inline-block rounded-full bg-white px-6 py-3 text-black shadow-[0_6px_20px_#fff3] transition-transform hover:scale-105"
          >
            Case Studies
          </Link>
        </section>
        <Playground />
        <section className="pt-28">
          <h2>{en ? "Focus" : "Fokus"}</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {(en
              ? [
                  ["Web development", "Building web apps and interfaces."],
                  ["UI engineering", "Turning product needs into usable screens."],
                  ["AI projects", "Exploring practical AI through projects."],
                ]
              : [
                  ["Pengembangan web", "Membangun aplikasi dan antarmuka web."],
                  ["UI engineering", "Menerjemahkan kebutuhan produk ke antarmuka."],
                  ["Proyek AI", "Mengeksplorasi penerapan AI lewat proyek."],
                ]
            ).map(([title, description]) => (
              <div key={title} className="border-t border-current/20 pt-4">
                <h3 className="text-xl">{title}</h3>
                <p className="mt-3 max-w-[28ch] opacity-65">{description}</p>
              </div>
            ))}
          </div>
          <Link
            href="/about"
            className="mt-8 inline-block underline underline-offset-4"
          >
            {en ? "About Mufid" : "Tentang Mufid"}
          </Link>
        </section>
      </div>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { RiftEmblem } from "@/components/rift/RiftBrand";
import {
  riftAbout,
  riftArchiveProjects,
  riftCapabilities,
  riftCapabilityItems,
  riftContact,
  riftFooter,
  riftImageCredits,
  riftIntro,
} from "@/lib/rift-data";
import { getProjectContent } from "@/lib/data";

/* ------------------------------------------------------------------ */
/* Shared chrome                                                       */
/* ------------------------------------------------------------------ */

function ChapterTop({ left, right }: { left: string; right?: string }) {
  return (
    <div className="rift-section-top">
      <span>{left}</span>
      {right ? (
        <span className="flex items-center gap-2.5">
          {right.toLowerCase().includes("open to work") && <i className="rift-status-dot inline-block" />}
          {right}
        </span>
      ) : null}
    </div>
  );
}

function DisplayHeading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`rift-h2 text-[var(--rift-paper)] ${className}`}>{children}</h2>
  );
}

/** The underlined arrow link the reference repeats across every chapter. */
function TextLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex w-max items-center justify-between gap-[45px] border-b border-[#657176] py-3.5 text-[11px] tracking-[0.12em] text-[var(--rift-paper)] transition-colors hover:text-[var(--rift-accent)]"
    >
      {label}
      <span
        aria-hidden="true"
        className="text-[21px] leading-none transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      >
        ↗
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* 01 — Intro                                                          */
/* ------------------------------------------------------------------ */

export function RiftIntro() {
  const { worldCaption } = riftIntro;

  return (
    <section id="projects" className="rift-chapter bg-[var(--rift-ink)] pt-[70px]">
      <ChapterTop left={riftIntro.chapter} right={riftIntro.status} />

      <div className="mt-[95px] mb-[76px] grid gap-10 md:grid-cols-[30%_70%] md:gap-0">
        <p className="rift-label mt-4 text-[10px] tracking-[0.3em] text-[#a4afb0]">
          {riftIntro.eyebrow}
        </p>

        <div>
          <div className="rift-reveal">
            <DisplayHeading>
              {riftIntro.titleLead}
              <span className="rift-serif text-[#a6b4b5]"> {riftIntro.titleAccent} </span>
              {riftIntro.titleTrail}
            </DisplayHeading>
          </div>

          <div className="mt-9 grid items-end gap-8 md:grid-cols-2 md:gap-[8%] md:mt-[37px]">
            <p className="max-w-[420px] text-[14px] leading-[1.9] text-[#95a3a7]">
              {riftIntro.body}
            </p>
            <TextLink href={riftIntro.link.href} label={riftIntro.link.label} />
          </div>
        </div>
      </div>

      {/* World view — full-bleed still with a caption block over it */}
      <div className="rift-reveal relative h-[420px] overflow-hidden bg-[#10202a] md:h-[620px]">
        <Image
          src="/rift/hero-stars.webp"
          alt=""
          fill
          sizes="100vw"
          className="scale-110 object-cover opacity-70"
        />
        <Image
          src="/rift/hero-planet.webp"
          alt="Night side of Earth with city lights, seen from orbit"
          fill
          sizes="100vw"
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#020a12c9,transparent_65%)]" />

        <div className="absolute bottom-8 left-6 z-10 max-w-[520px] md:bottom-10 md:left-10">
          <p className="rift-label text-[9px] tracking-[0.2em] text-[#bed2d1]">{worldCaption.kicker}</p>
          <h3 className="rift-display mt-3 text-[clamp(26px,3vw,44px)] text-[var(--rift-paper)]">
            {worldCaption.title}
          </h3>
          <p className="rift-label mt-4 text-[9px] tracking-[0.2em]">{worldCaption.sub}</p>
        </div>

        <div className="absolute right-5 bottom-8 z-10 hidden text-right md:right-9 md:bottom-10 md:block">
          <p className="rift-label text-[9px] leading-[1.8] tracking-[0.1em] text-[#bed2d1]">
            {worldCaption.atmosphere}
          </p>
          <p className="rift-label text-[9px] leading-[1.8] tracking-[0.1em] text-[#bed2d1]">
            {worldCaption.origin}
          </p>
        </div>

        {/* Viewfinder corners */}
        <span className="pointer-events-none absolute inset-4 border-t border-l border-[#c5d6cc]/40 w-[22px] h-[22px]" aria-hidden="true" />
        <span className="pointer-events-none absolute right-4 bottom-4 border-b border-r border-[#c5d6cc]/40 w-[22px] h-[22px]" aria-hidden="true" />
      </div>

      <div className="mt-8 grid gap-6 border-b border-[var(--rift-line)] pb-8 sm:grid-cols-3 sm:gap-[30px]">
        {riftIntro.facts.map((fact) => (
          <div key={fact.num} className="flex items-baseline gap-3">
            <span className="rift-label text-[9px] text-[#74878d]">{fact.num}</span>
            <span className="rift-label text-[9px] tracking-[0.14em] text-[var(--rift-paper)]">{fact.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 02 — About                                                          */
/* ------------------------------------------------------------------ */

export function RiftAbout() {
  return (
    <section
      id="about"
      className="rift-chapter relative min-h-[760px] bg-[radial-gradient(ellipse_at_66%_50%,#19323c_0%,#09171f_35%,#050c11_70%)] pb-[130px] md:min-h-[980px]"
    >
      <ChapterTop left={riftAbout.chapter} right={riftAbout.status} />

      <div className="relative z-[3] mt-20 w-full md:mt-[120px] md:w-[47%]">
        <p className="rift-label mb-8 text-[10px] tracking-[0.24em] text-[#a4afb0]">
          {riftAbout.eyebrow}
        </p>
        <div className="rift-reveal">
          <DisplayHeading>
            {riftAbout.titleLead}
            <span className="rift-serif text-[#a6b4b5]"> {riftAbout.titleAccent} </span>
            {riftAbout.titleTrail}
          </DisplayHeading>
        </div>
        <p className="mt-8 max-w-[380px] text-[14px] leading-[1.9] text-[#95a3a7]">
          {riftAbout.body}
        </p>
        <p className="mt-5 max-w-[380px] text-[13px] leading-[1.9] text-[#7f9499]">
          {riftAbout.copy}
        </p>
      </div>

      {/* Orbital scene — three ring planes with the planet core behind the figure */}
      <div
        className="pointer-events-none absolute right-[-14%] top-[46%] z-[1] hidden aspect-square w-[86%] [perspective:800px] [transform:rotate(-17deg)] md:right-[3%] md:top-[16%] md:block md:w-[52%]"
        aria-hidden="true"
      >
        <div className="absolute inset-0 rounded-full border border-[#c6a67e28] [transform:rotateX(60deg)] [animation:rift-orbit_35s_linear_infinite] [box-shadow:0_0_40px_#5aa0a022]" />
        <div className="absolute inset-[8%] rounded-full border border-[#9cd9dc22] [transform:rotateX(65deg)_rotateY(35deg)] [animation:rift-orbit_47s_linear_infinite_reverse]" />
        <div className="absolute inset-[-15%] rounded-full border border-dashed border-[#9cd9dc18] [transform:rotateX(45deg)_rotateY(-40deg)]" />
        <div className="absolute inset-[17%] rounded-full bg-[radial-gradient(circle_at_30%_25%,#31444d80,#030a12_70%)] [box-shadow:-10px_-10px_70px_#5999a122]" />
      </div>

      {/* Giant chapter numeral, clipped by the section edge like the reference */}
      <span
        className="pointer-events-none absolute right-[2%] top-[4%] select-none font-[Arial,Helvetica,sans-serif] text-[clamp(120px,17vw,260px)] leading-none font-extralight tracking-tighter text-[#92aab409]"
        aria-hidden="true"
      >
        {riftAbout.giantNumber}
      </span>

      {/* Figure card: a real still from the portfolio's imagery */}
      <div className="rift-reveal relative z-[2] mt-14 w-full overflow-hidden border border-[var(--rift-line)] bg-[#070f14]/80 md:absolute md:bottom-[6%] md:right-[6%] md:mt-0 md:w-[46%]">
        <div className="relative aspect-[4/3]">
          <Image
            src="/rift/archive-02.webp"
            alt="Earth's horizon at night, photographed from orbit"
            fill
            sizes="(max-width: 768px) 100vw, 46vw"
            className="object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#050c11_4%,transparent_60%)]" />
          <span className="pointer-events-none absolute right-4 top-4 border-r border-t border-[#a8b6b4]/60 w-4 h-4" aria-hidden="true" />
          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
            {riftAbout.figureLabel.map((line, i) => (
              <p
                key={line}
                className={`rift-label text-[9px] tracking-[0.14em] ${i === 1 ? "text-[#7f9499]" : "text-[var(--rift-paper)]"}`}
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 03 — Gameplay (system tabs)                                         */
/* ------------------------------------------------------------------ */

function SystemVisual({ mode }: { mode: "web" | "desktop" | "ai" }) {
  const planetBackground =
    mode === "desktop"
      ? "[background:radial-gradient(circle_at_30%_30%,#b18b6a,#432a22_50%,#070b10_75%)]"
      : mode === "ai"
        ? "[background:repeating-linear-gradient(45deg,#427383_0_2px,#122733_3px_12px)] [border-radius:20%] [transform:rotate(45deg)]"
        : "[background:radial-gradient(circle_at_30%_30%,#709492,#1c333d_45%,#030e18_75%)]";

  return (
    <div
      className="relative min-h-[290px] overflow-hidden [perspective:650px] [background:radial-gradient(ellipse,#23434a44,transparent_65%)]"
      aria-hidden="true"
    >
      <div className="absolute inset-[5%_0_10%] border border-[#81aeb71c] [clip-path:polygon(0_0,92%_0,100%_10%,100%_100%,8%_100%,0_90%)] [background:linear-gradient(90deg,transparent_49.8%,#81aeb713_50%,transparent_50.2%),linear-gradient(transparent_49.8%,#81aeb713_50%,transparent_50.2%)]" />

      <div
        className={`absolute left-[calc(50%-72px)] top-[60px] h-[145px] w-[145px] rounded-full [box-shadow:inset_-20px_-14px_46px_#020a12,0_0_40px_#4f9ba933] ${planetBackground}`}
      >
        <span className="absolute inset-0 rounded-full opacity-70 [background:repeating-linear-gradient(0deg,transparent_0_4px,transparent_5px_6px)]" />
        <span className="absolute inset-0 rounded-full opacity-60 [background-image:url('/rift/textures/holo-planet.webp')] [background-position:47%_center] [background-size:auto_100%] mix-blend-screen" />
      </div>

      <div className="absolute left-[calc(50%-140px)] top-0 h-[280px] w-[280px] rounded-full border border-[#72b7c366] [transform:rotateX(63deg)_rotateY(-18deg)] [animation:rift-orbit_16s_linear_infinite]" />
      <div className="absolute left-[calc(50%-140px)] top-0 h-[280px] w-[280px] rounded-full border border-dashed border-[#72b7c344] [transform:rotateX(-35deg)_rotateY(55deg)] [animation:rift-orbit_16s_linear_infinite_reverse]" />

      <div className="absolute top-[20%] right-[10%] left-[10%] h-px [background:#9bced457] [box-shadow:0_0_15px_#93e4e4] [animation:rift-scan_7s_linear_infinite] mix-blend-screen" />

      <p className="rift-label absolute inset-x-0 bottom-1 text-center text-[8px] tracking-[0.15em] text-[#7e999e]">
        SYSTEM / ONLINE
      </p>
    </div>
  );
}

export function RiftCapabilities() {
  return (
    <section id="capabilities" className="rift-chapter bg-[var(--rift-ink)] pt-[70px] pb-[120px]">
      <ChapterTop left={riftCapabilities.chapter} right={riftCapabilities.status} />

      <div className="mt-20 flex flex-col items-start justify-between gap-8 md:mt-[95px] md:mb-[70px] md:flex-row">
        <DisplayHeading className="rift-reveal max-w-[70%]">
          {riftCapabilities.titleLead}
          <br className="hidden md:block" />
          <span className="rift-serif text-[#a6b4b5]"> {riftCapabilities.titleTrail}</span>
        </DisplayHeading>
        <p className="rift-label max-w-[230px] text-[9px] leading-[1.9] tracking-[0.16em] text-[#8d999b]">
          {riftCapabilities.eyebrow}
        </p>
      </div>

      {/* Three systems, laid out as an accessible accordion of panels */}
      <div className="border-b border-[var(--rift-line)]">
        {riftCapabilityItems.map((system) => (
          <div
            key={system.num}
            className="grid gap-8 border-t border-[var(--rift-line)] py-10 md:grid-cols-[30%_70%] md:gap-0 md:py-0"
          >
            <div className="flex items-start md:pr-10">
              <div className="flex w-full items-baseline gap-5 px-0 py-0 md:border-t-0 md:py-7">
                <span className="font-[var(--rift-mono)] text-[10px] text-[#657880]">{system.num}</span>
                <h3 className="text-[22px] text-[var(--rift-paper)] md:text-[24px]">{system.title}</h3>
                <span className="ml-auto text-[22px] text-[var(--rift-paper)]" aria-hidden="true">
                  ↗
                </span>
              </div>
            </div>

            <div className="grid gap-8 pb-2 md:grid-cols-2 md:gap-10 md:py-2.5 md:pl-8">
              <SystemVisual mode={system.visual} />
              <div className="self-center">
                <p className="rift-label text-[9px] tracking-[0.18em] text-[#7f9499]">{system.eyebrow}</p>
                <h4 className="rift-display mt-4 text-[clamp(24px,2.4vw,34px)]">{system.heading}</h4>
                <p className="mt-4 max-w-[380px] text-[13px] leading-[1.8] text-[#95a3a7]">{system.body}</p>
                <div className="mt-6">
                  <TextLink href={system.link.href} label={system.link.label} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 04 — Archive                                                        */
/* ------------------------------------------------------------------ */

export function RiftArchive() {
  return (
    <section id="archive" className="rift-chapter bg-[#091218] pb-[110px]">
      <ChapterTop left="04 / FIELD RECORDINGS" right="IMAGES FROM THE OTHER SIDE" />

      <div className="my-[70px] flex flex-col items-start justify-between gap-6 md:mb-[50px] md:flex-row md:items-end">
        <DisplayHeading className="rift-reveal">
          Proof of the <span className="rift-serif text-[#a6b4b5]">impossible.</span>
        </DisplayHeading>
        <p className="rift-label text-[9px] tracking-[0.2em] text-[#8d999b]">THE VISUAL ARCHIVE</p>
      </div>

      <div className="grid items-start gap-9 md:grid-cols-[1.2fr_1fr] md:gap-[35px]">
        {riftArchiveProjects.map((project, i) => {
          const content = getProjectContent(project, "en");
          return (
            <Link
              key={project.id}
              href={`/rift/projects/${project.id}`}
              className={`group block overflow-hidden ${i === 1 ? "md:mt-[90px]" : ""}`}
            >
              <div className="relative aspect-[1.6] overflow-hidden">
                <Image
                  src={project.image}
                  alt={`${content.title} interface still`}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-cover saturate-[0.75] transition-[transform,filter] duration-[800ms] group-hover:scale-[1.035] group-hover:saturate-100"
                />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,#050c11cc,transparent_55%)] opacity-80 transition-opacity duration-700 group-hover:opacity-40" />
                <span className="pointer-events-none absolute right-4 top-4 border-r border-t border-[#c5d6cc]/50 w-[18px] h-[18px]" aria-hidden="true" />
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-[var(--rift-line)] bg-[#091218] py-5">
                <span className="rift-label text-[10px] tracking-[0.1em] text-[var(--rift-paper)]">
                  00{i + 1} / {content.title.toUpperCase()}
                </span>
                <span className="text-[18px] leading-none text-[var(--rift-paper)]" aria-hidden="true">
                  ↗
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <p className="rift-label mt-14 text-[8px] leading-[2] tracking-[0.12em] text-[#5f7278]">
        STILLS: {riftImageCredits.join(" · ")} (PUBLIC DOMAIN)
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 05 — Dispatch                                                       */
/* ------------------------------------------------------------------ */

export function RiftContact() {
  return (
    <section id="contact" className="rift-chapter min-h-[650px] bg-[radial-gradient(ellipse_at_50%_100%,#29434a66,transparent_60%)] py-[130px] text-center">
      <ChapterTop left={riftContact.chapter} />

      <div
        className="pointer-events-none absolute left-1/2 top-[100px] h-[900px] w-[900px] -translate-x-1/2 rounded-full border border-[#8da7af26] [animation:rift-beacon_8s_ease-in-out_infinite]"
        aria-hidden="true"
      >
        <span className="absolute inset-[35px] rounded-full border border-[#8da7af17]" />
        <span className="absolute inset-[-35px] rounded-full border border-dashed border-[#8da7af17] opacity-50" />
      </div>

      <p className="rift-label relative z-[1] mt-24 text-[10px] tracking-[0.26em] text-[#899a9f]">
        {riftContact.eyebrow}
      </p>

      <div className="rift-reveal relative z-[1] my-8">
        <DisplayHeading>
          {riftContact.titleLead}
          <span className="rift-serif text-[#a6b4b5]"> {riftContact.titleAccent}</span>
        </DisplayHeading>
      </div>

      <a
        href={riftContact.action.href}
        className="group relative z-[1] inline-flex min-h-[49px] items-center justify-center gap-7 border border-[#a7aaa2] px-6 py-3.5 text-[11px] tracking-[0.28em] text-[var(--rift-paper)] uppercase transition-colors duration-300 hover:bg-[var(--rift-paper)] hover:text-[#071016] hover:shadow-[0_0_35px_#a4d9df20]"
      >
        {riftContact.action.label}
        <span aria-hidden="true" className="text-[13px]">
          ↗
        </span>
        <span
          className="pointer-events-none absolute inset-1 border border-transparent transition-all duration-400 group-hover:-inset-1.5 group-hover:border-[#c6d3cb50]"
          aria-hidden="true"
        />
      </a>

      <div className="relative z-[1] mx-auto mt-14 grid max-w-[760px] gap-px border-y border-[var(--rift-line)] sm:grid-cols-2">
        {riftContact.channels.map((channel) => (
          <a
            key={channel.label}
            href={channel.href}
            target={channel.href.startsWith("http") ? "_blank" : undefined}
            rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="flex items-center justify-between gap-4 px-4 py-4 text-left transition-colors hover:text-[var(--rift-accent)]"
          >
            <span className="rift-label text-[9px] tracking-[0.2em]">{channel.label}</span>
            <span className="rift-label truncate text-[9px] tracking-[0.12em] text-[var(--rift-paper)] normal-case">
              {channel.value}
            </span>
          </a>
        ))}
      </div>

      <p className="rift-label relative z-[1] mt-9 text-[9px] tracking-[0.2em] text-[#899a9f]">
        {riftContact.note}
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export function RiftFooter() {
  return (
    <footer className="flex flex-col items-center justify-between gap-5 border-t border-[var(--rift-line)] px-[6%] py-9 text-center md:flex-row md:gap-6 md:px-[5%] md:text-left">
      <span className="flex items-center gap-3 text-[12px] tracking-[0.4em] text-[var(--rift-paper)] uppercase">
        <RiftEmblem className="h-7 w-5" />
        {riftFooter.brand}
      </span>
      <p className="rift-label text-[9px] tracking-[0.1em] text-[#89989b]">{riftFooter.copyright}</p>
      <a
        href="#home"
        className="rift-label text-[9px] tracking-[0.1em] text-[#89989b] transition-colors hover:text-[var(--rift-paper)]"
      >
        {riftFooter.returnLabel}
      </a>
    </footer>
  );
}

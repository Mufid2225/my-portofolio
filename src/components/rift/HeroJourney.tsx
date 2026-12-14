"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { RiftTitle } from "@/components/rift/RiftBrand";
import { riftHeroIndex, riftIdentity } from "@/lib/rift-data";
import { useHeroMotion } from "@/components/rift/useRiftMotion";

/**
 * Sticky hero.
 *
 * The reference stacks the scene into parallax layers and drives them from a
 * taller wrapper's scroll progress. Same trick here, but the motion is exposed
 * as CSS custom properties (`--progress`, `--departure`, `--pointer-x/y`) that
 * the layers read, so all animation stays on the compositor.
 */
export function HeroJourney() {
  const journeyRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useHeroMotion({ target: journeyRef, host: heroRef });

  return (
    <div ref={journeyRef} className="relative h-[220vh] bg-[#03080f] md:h-[250vh]">
      <section
        ref={heroRef}
        id="home"
        className="sticky top-0 h-[100svh] overflow-hidden [--departure:0] [--progress:0]"
      >
        {/* Layer 0 — far-field nebula, drifts slowest of all */}
        <div className="pointer-events-none absolute -inset-[6%] scale-x-[-1] will-change-transform">
          <div className="rift-nebula h-full w-full" aria-hidden="true" />
        </div>

        {/* Layer 1 — deep-field stars, slowest */}
        <div className="absolute inset-0 overflow-clip">
          <div className="absolute inset-0 will-change-transform">
            <Image
              src="/rift/hero-stars.webp"
              alt=""
              fill
              sizes="100vw"
              loading="eager"
              className="object-cover opacity-70 [transform:translate3d(calc(var(--pointer-x,0px)*0.05),calc(var(--progress)*4vh),0)_scale(1.06)]"
            />
            {/*
              Twinkle pass: the same plate with an oscillating alpha, faded out
              where the headline sits so the extra haze never softens the thin
              wireframe line. Top-left stays untouched; the depth lands on the
              right, beside the ring.
            */}
            <Image
              src="/rift/hero-stars.webp"
              alt=""
              fill
              sizes="100vw"
              loading="eager"
              className="rift-twinkle object-cover opacity-70 [mask-image:linear-gradient(to_right,transparent_26%,#000_68%)] [transform:translate3d(calc(var(--pointer-x,0px)*0.05),calc(var(--progress)*4vh),0)_scale(1.06)]"
            />
          </div>
        </div>

        {/* Falling light — one streak, well clear of the copy column */}
        <div className="pointer-events-none absolute inset-0 z-[1] overflow-clip" aria-hidden="true">
          <span className="rift-meteor absolute left-[66%] top-[13%] block md:left-[78%] md:top-[9%]" />
        </div>

        {/* Layer 2 — planet limb */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-[-6vh] h-[86vh] will-change-transform [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.4)_16%,#000_46%)] [transform:translate3d(0,calc(var(--progress)*-8vh),0)_scale(1.04)]"
          aria-hidden="true"
        >
          <Image
            src="/rift/hero-planet.webp"
            alt="Earth's horizon at night, photographed from orbit"
            fill
            sizes="100vw"
            loading="eager"
            className="object-cover object-bottom opacity-88 mix-blend-screen [transform:translate3d(calc(var(--pointer-x,0px)*0.16),calc(var(--pointer-y,0px)*0.16),0)]"
          />
        </div>

        {/* Corona — the cyan glow along the limb, breathing slowly */}
        <div className="rift-corona pointer-events-none absolute inset-x-0 bottom-[22%] h-[38%] bg-[radial-gradient(ellipse_at_64%_75%,#3ad5e412,transparent_64%)] mix-blend-screen will-change-[opacity,scale]" />

        {/* Layer 3 — the relic (Saturn's rings, treated as the ship) */}
        <div className="pointer-events-none absolute inset-0 overflow-clip">
          <div className="rift-relic absolute left-[80%] top-[30%] w-[128%] max-w-none -translate-x-1/2 opacity-45 will-change-transform sm:left-[78%] sm:top-[24%] sm:opacity-60 md:left-[101%] md:top-[6%] md:w-[74%] md:opacity-100">
            <div className="rift-float">
              <Image
                src="/rift/hero-relic.webp"
                alt=""
                width={1688}
                height={763}
                sizes="(max-width: 768px) 128vw, 78vw"
                loading="eager"
                className="h-auto w-full opacity-90"
              />
            </div>
          </div>
        </div>

        {/* Shade — keeps the left copy legible and pushes depth */}
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(2,8,11,0.58),transparent_46%),linear-gradient(0deg,rgba(3,8,11,0.62),transparent_28%,transparent_82%,rgba(2,8,11,0.42))]"
          aria-hidden="true"
        />

        {/*
          Headline scrim. The star plate carries a painted nebula wash that
          screen-blends under the type; this vertical feather restores contrast
          for the copy column without flattening the rest of the sky.
        */}
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(3,9,13,0.62)_0%,rgba(3,9,13,0.34)_34%,transparent_62%),radial-gradient(ellipse_at_18%_42%,rgba(3,9,13,0.5)_0%,transparent_58%)]"
          aria-hidden="true"
        />

        {/* Reading scrim for narrow screens, where the relic sits behind the title */}
        <div
          className="pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(100deg,rgba(3,9,13,0.92)_0%,rgba(3,9,13,0.72)_38%,rgba(3,9,13,0.15)_68%,transparent_100%)] md:hidden"
          aria-hidden="true"
        />

        {/* Departure veil — fades the hero into the next chapter as you scroll */}
        <div
          className="pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(0deg,#050c11_0%,#050c1199_34%,transparent_85%)] opacity-[var(--departure)]"
          aria-hidden="true"
        />

        {/* Copy block */}
        <div className="rift-hero-copy absolute left-[6%] top-[13%] z-[3] w-[88%] max-w-[640px] will-change-transform md:left-[3.5%] md:top-[17.2%] md:w-[36%]">
          <p className="rift-label rift-line text-[9px] tracking-[0.3em] text-[#a4afb0] [animation:rift-signal-arrive_1.7s_0.1s_both] md:text-[10px]">
            {riftIdentity.eyebrow}
          </p>

          <h1 className="mt-7 md:mt-6">
            <span className="sr-only">
              {riftIdentity.name} — {riftIdentity.role}
            </span>
            <RiftTitle top={riftIdentity.firstName} bottom={riftIdentity.lastName} animated className="w-full" />
          </h1>

          <p className="mt-4 ml-[15px] font-[var(--rift-mono)] text-[11px] tracking-[0.26em] text-[var(--rift-paper)] uppercase [animation:rift-signal-arrive_1.8s_0.45s_both] sm:text-[13px] sm:tracking-[0.42em] md:text-[clamp(14px,1.26vw,23px)] md:whitespace-nowrap">
            {riftIdentity.tagline}
          </p>

          <Link
            href="#projects"
            className="rift-label group relative ml-[18px] mt-9 inline-flex min-h-[49px] items-center justify-center gap-6 border border-[#a7aaa2] px-6 py-3.5 text-[10px] tracking-[0.28em] text-[var(--rift-paper)] transition-colors duration-300 hover:bg-[var(--rift-paper)] hover:text-[#071016] md:mt-6 md:min-h-[42px] md:gap-6 md:px-6 md:py-3"
          >
            <span aria-hidden="true" className="text-[13px]">
              ▶
            </span>
            SEE MY WORK
            <span
              className="pointer-events-none absolute inset-1 border border-transparent transition-all duration-400 group-hover:-inset-1.5 group-hover:border-[#c6d3cb50]"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Numbered index — the reference's right rail */}
        <nav
          className="rift-index rift-depart absolute right-[6%] top-[16%] z-[4] hidden flex-col [text-shadow:0_1px_6px_rgba(2,8,13,1),0_0_18px_rgba(2,8,13,0.85)] md:right-[3.1%] md:top-[21.5%] md:flex"
          aria-label="Chapter index"
        >
          <span className="absolute bottom-0 left-[25px] top-0 w-px bg-[#84939166]" aria-hidden="true" />
          {riftHeroIndex.map((item) => (
            <a
              key={item.num}
              href={item.href}
              className="relative flex h-[34px] items-center gap-7 text-[9px] tracking-[0.17em] text-[#88989d] uppercase transition-colors hover:text-white"
            >
              <span className="font-[var(--rift-mono)] text-[8px] text-[#88989d]">{item.num}</span>
              <span className="font-[var(--rift-mono)]">{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Coordinates, bottom-left */}
        <div className="rift-depart absolute bottom-[7.2%] left-[6%] z-[4] flex items-center gap-5 font-[var(--rift-mono)] text-[9px] tracking-[0.18em] text-[#99acb1] uppercase md:left-[3.2%] md:text-[10px]">
          <span className="relative block h-[31px] w-[31px]" aria-hidden="true">
            <span className="absolute left-0 top-[15px] h-px w-full bg-[#9ba9aa88]" />
            <span className="absolute left-[15px] top-0 h-full w-px bg-[#9ba9aa88]" />
          </span>
          <div className="leading-[1.7]">
            <p>MALANG, INDONESIA</p>
            <p>-07.9714° 112.6631° E</p>
          </div>
        </div>

        {/* Scroll cue, bottom-center/right */}
        <div className="rift-depart absolute bottom-6 left-1/2 z-[4] flex -translate-x-1/2 items-center gap-3.5 font-[var(--rift-mono)] text-[8px] tracking-[0.2em] whitespace-nowrap text-[#bdcaca] uppercase md:right-[3%] md:bottom-[3%] md:left-auto md:translate-x-0 md:text-[9px]">
          <span className="text-[#83b3b7]">01 / 04</span>
          <span className="h-[30px] w-px origin-top bg-[#b8c4be] [animation:rift-descent_3.5s_ease-in-out_infinite]" aria-hidden="true" />
          <span>SCROLL TO EXPLORE</span>
        </div>

        {/* Progress hairline */}
        <div
          className="absolute inset-x-0 bottom-0 z-[4] h-0.5 origin-left bg-[var(--rift-paper)] opacity-50"
          style={{ transform: "scaleX(var(--progress))" }}
          aria-hidden="true"
        />
      </section>
    </div>
  );
}

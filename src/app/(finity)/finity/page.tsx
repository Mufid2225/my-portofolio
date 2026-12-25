import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FinityMotionScope } from "@/components/finity/FinityMotionScope";
import FinityBlackHoleHero from "@/components/finity/FinityBlackHoleHero";
import { FinitySectionHeader } from "@/components/finity/FinitySection";
import FinityWorkCards from "@/components/finity/FinityWorkCards";
import { finityFeatured, finityProfile, finityServices } from "@/lib/finity-data";

export const metadata: Metadata = {
  title: "Home",
  description: finityProfile.intro,
};

export default function FinityHomePage() {
  const row1Stack = finityProfile.stack.filter((item) => item.row === 1);
  const row2Stack = finityProfile.stack.filter((item) => item.row === 2);

  return (
    <FinityMotionScope>
      <main className="overflow-clip">
        <FinityBlackHoleHero name={finityProfile.name} role={finityProfile.role} />

        {/* Post-portal statement + 2-row grayscale stack marquee */}
        <section className="bg-white px-6 py-28 text-center md:py-40">
          <div className="mx-auto max-w-[960px]">
            <p className="finity-label finity-reveal mb-6">
              {finityProfile.name} · {finityProfile.location}
            </p>
            <h2 className="finity-display finity-reveal finity-statement__title text-[#0d0d0d]">
              Frontend engineer crafting clear, fast digital products.
            </h2>
          </div>

          <div className="finity-reveal mx-auto mt-14 max-w-[680px] space-y-6">
            <div className="finity-marquee">
              <div className="finity-marquee__track">
                {[...row1Stack, ...row1Stack].map((item, index) => (
                  <div
                    key={`${item.name}-r1-${index}`}
                    className="flex shrink-0 items-center gap-2.5 opacity-55 grayscale transition-opacity hover:opacity-90"
                  >
                    <Image
                      src={item.src}
                      alt={item.name}
                      width={22}
                      height={22}
                      sizes="22px"
                      className="h-[22px] w-[22px] object-contain"
                    />
                    <span className="finity-label text-[#0d0d0d]">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="finity-marquee">
              <div className="finity-marquee__track finity-marquee__track--reverse">
                {[...row2Stack, ...row2Stack].map((item, index) => (
                  <div
                    key={`${item.name}-r2-${index}`}
                    className="flex shrink-0 items-center gap-2.5 opacity-55 grayscale transition-opacity hover:opacity-90"
                  >
                    <Image
                      src={item.src}
                      alt={item.name}
                      width={22}
                      height={22}
                      sizes="22px"
                      className="h-[22px] w-[22px] object-contain"
                    />
                    <span className="finity-label text-[#0d0d0d]">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sticky 3D depth-flythrough Selected Work showcase */}
        <FinityWorkCards projects={finityFeatured} />

        <section className="finity-dark px-6 py-24 md:px-16">
          <FinitySectionHeader
            index="02 / SERVICES"
            title="Our services"
            aside={`${finityServices.length} disciplines`}
          />

          <div className="mt-14 divide-y divide-white/10">
            {finityServices.map((service) => (
              <article
                key={service.index}
                className="finity-reveal grid gap-6 py-10 md:grid-cols-[140px_1fr_1fr]"
              >
                <span className="finity-label text-white/50">
                  {service.index} / 0{finityServices.length}
                </span>
                <h3 className="finity-display text-[clamp(26px,3vw,40px)] text-white">
                  {service.title}
                </h3>
                <div>
                  <p className="max-w-[46ch] text-[15px] leading-relaxed text-white/60">
                    {service.body}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="finity-label text-white/40">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="finity-dark px-6 pb-24 md:px-16">
          <div className="flex flex-col gap-8 border-t border-white/15 pt-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="finity-label text-white/50">Let&apos;s get started</p>
              <h2 className="finity-display mt-4 text-[clamp(40px,7vw,96px)] text-white">
                Contact us
              </h2>
            </div>
            <Link
              href="/finity/contact"
              className="finity-pill bg-white text-black hover:bg-[#e8e8e8]"
            >
              Contact us <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-white/15 pt-6">
            <Image
              src="/profile/avatar.webp"
              alt="Portrait of Mufid"
              width={44}
              height={44}
              sizes="44px"
              className="rounded-full grayscale"
            />
            <span className="finity-label text-white/40">
              © 2026 {finityProfile.name}
            </span>
            <span className="finity-label ml-auto text-white/40">Frontend Developer</span>
          </div>
        </section>
      </main>
    </FinityMotionScope>
  );
}

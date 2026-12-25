import Image from "next/image";
import { finityIndustries, finityPrinciples, finityProfile } from "@/lib/finity-data";

export default function FinityAbout() {
  return (
    <div className="bg-white px-6 pb-28 md:px-16">
      <section className="pt-24">
        <span className="finity-label">About</span>
        <h1 className="finity-display mt-8 text-[clamp(44px,10vw,140px)]">
          To choose <span className="text-black/35">what takes form.</span>
        </h1>
      </section>

      <section className="mt-20 grid gap-10 md:grid-cols-[160px_1fr]">
        <span className="finity-label">Intro</span>
        <div className="max-w-[64ch] space-y-5 text-[17px] leading-relaxed">
          {finityProfile.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="text-black/50">
            {finityProfile.role} — {finityProfile.location}
          </p>
        </div>
      </section>

      <section className="mt-24">
        <span className="finity-label">Our ground rules</span>
        <ol className="mt-8 divide-y divide-black/10">
          {finityPrinciples.map((rule, index) => (
            <li
              key={rule}
              className="finity-reveal flex items-baseline gap-4 py-3 text-[clamp(18px,2.4vw,34px)] leading-snug"
            >
              <span className="finity-label w-8 shrink-0 text-black/40">
                {String(index + 1).padStart(3, "0")}
              </span>
              <span className="text-black/30">/</span>
              <span>{rule}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-24 grid gap-14 md:grid-cols-2">
        <div>
          <span className="finity-label">Expertise</span>
          <ul className="mt-6 space-y-2">
            {finityProfile.stack.map((tech) => (
              <li key={tech.name} className="text-[clamp(17px,1.9vw,24px)]">
                {tech.name}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <span className="finity-label">Industries</span>
          <ul className="mt-6 space-y-2">
            {finityIndustries.map((industry) => (
              <li key={industry} className="text-[clamp(17px,1.9vw,24px)]">
                {industry}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="finity-dark finity-grain relative mt-24 overflow-hidden rounded-xl p-8 md:p-14">
        <div className="finity-stars" aria-hidden="true" />
        <div className="relative z-10 grid gap-10 md:grid-cols-[1fr_140px] md:items-end">
          <div className="space-y-5 text-[16px] leading-relaxed text-white/70">
            {finityProfile.about.experience.map((item) => (
              <p key={item.company + item.period}>
                <span className="text-white">{item.company}</span> — {item.role}, {item.period}.{" "}
                {item.summary}
              </p>
            ))}
            <p className="text-white">
              If you are building something that deserves the care, I would like to hear about it.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-center">
            <Image
              src="/profile/avatar.webp"
              alt="Portrait of Mufid"
              width={96}
              height={96}
              sizes="96px"
              className="rounded-full object-cover grayscale"
            />
            <span className="finity-display text-2xl text-white">Mufid.</span>
          </div>
        </div>
      </section>
    </div>
  );
}

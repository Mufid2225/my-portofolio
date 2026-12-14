import type { Metadata } from "next";
import Image from "next/image";
import { skills, socialLinks, techStackItems } from "@/lib/data";
import { riftIdentity } from "@/lib/rift-data";
import en from "@/locales/en.json";
import { RiftMotionScope } from "@/components/rift/RiftMotionScope";
import { RiftFooter } from "@/components/rift/RiftSections";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "The operator behind the portfolio — background, education, certificates, industry experience, and the full stack arsenal.",
};

const education = en.about.education;
const certificates = en.about.certificates;
const experience = en.about.experience;

export default function RiftAboutPage() {
  return (
    <RiftMotionScope>
      <main className="overflow-clip pt-24">
        {/* Operator record */}
        <section className="rift-chapter bg-[var(--rift-ink)] pb-16">
          <div className="rift-section-top">
            <span>02 / ABOUT ME</span>
            <span className="flex items-center gap-2.5">
              <i className="rift-status-dot inline-block" />
              FRONTEND DEVELOPER
            </span>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-[46%_54%] md:gap-0">
            <div>
              <p className="rift-label text-[10px] tracking-[0.26em] text-[#a4afb0]">
                {riftIdentity.eyebrow}
              </p>
              <h1 className="rift-display rift-reveal mt-5 text-[clamp(40px,5.6vw,92px)]">
                About <span className="rift-serif text-[#a6b4b5]">me.</span>
              </h1>
              <p className="mt-7 max-w-[430px] text-[14px] leading-[1.9] text-[#95a3a7]">
                {en.about.p1}
              </p>
              <p className="mt-4 max-w-[430px] text-[14px] leading-[1.9] text-[#7f9499]">
                {en.about.p2}
              </p>
              <p className="mt-4 max-w-[430px] text-[14px] leading-[1.9] text-[#7f9499]">
                {en.about.p3}
              </p>

              <div className="mt-10 border-t border-[var(--rift-line)] pt-6">
                {[
                  { label: "NAME", value: riftIdentity.name },
                  { label: "ROLE", value: riftIdentity.role },
                  { label: "LOCATION", value: riftIdentity.location },
                  { label: "STATUS", value: "OPEN TO WORK" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--rift-line)] py-3"
                  >
                    <span className="rift-label text-[9px] tracking-[0.18em] text-[#7f9499]">{row.label}</span>
                    <span className="rift-label text-[9px] tracking-[0.12em] text-[var(--rift-paper)] normal-case">
                      {row.value}
                    </span>
                  </div>
                ))}

                <div className="mt-7 flex flex-wrap gap-2.5">
                  {[
                    { label: "EMAIL", href: `mailto:${socialLinks.email}` },
                    { label: "GITHUB", href: socialLinks.github },
                    { label: "TELEGRAM", href: socialLinks.telegram },
                    { label: "INSTAGRAM", href: socialLinks.instagram },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="rift-label border border-[var(--rift-line)] px-3 py-2 text-[9px] tracking-[0.16em] text-[#95a3a7] transition-colors hover:border-[#a7aaa2] hover:text-[var(--rift-paper)]"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Operator portrait, treated as a classified still */}
            <div className="rift-reveal relative md:pl-12">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[var(--rift-line)]">
                <Image
                  src="/profile/avatar.webp"
                  alt="Portrait of Muhammad Mufid Arhaburrizky"
                  fill
                  sizes="(max-width: 768px) 100vw, 46vw"
                  className="object-cover object-[center_35%] saturate-[0.35] transition-all duration-[900ms] hover:saturate-100 hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,#050c11_2%,#050c1144_30%,transparent_70%)]" />
                <div className="absolute inset-4 border border-[#c5d6cc]/20" />
                <span className="absolute left-6 top-6 h-5 w-5 border-l border-t border-[#c5d6cc]/70" aria-hidden="true" />
                <span className="absolute right-6 bottom-6 h-5 w-5 border-r border-b border-[#c5d6cc]/70" aria-hidden="true" />
                <div className="absolute inset-x-6 bottom-6">
                  <p className="rift-label text-[9px] tracking-[0.18em] text-[#bed2d1]">
                    PORTRAIT / MALANG, 2026
                  </p>
                  <p className="rift-label mt-2 text-[9px] tracking-[0.12em] text-[#7f9499]">
                    {riftIdentity.location.split("—")[0]?.trim().toUpperCase()} · OPEN TO WORK
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Academic track record */}
        <section className="rift-chapter bg-[#091218]">
          <div className="rift-section-top">
            <span>03 / ACADEMIC TRACK RECORD</span>
            <span>EDUCATION LOG</span>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {education.map((edu, i) => (
              <div
                key={edu.school}
                className="rift-reveal border-t border-[var(--rift-line)] pt-5 transition-colors hover:border-[#a7aaa2]"
              >
                <p className="rift-label text-[9px] tracking-[0.16em] text-[#7f9499]">{edu.period}</p>
                <p className="mt-3 text-[17px] leading-snug text-[var(--rift-paper)]">{edu.school}</p>
                {edu.major && (
                  <p className="rift-label mt-2 text-[9px] tracking-[0.12em] text-[#8d999b] normal-case">
                    {edu.major}
                  </p>
                )}
                <p className="rift-label mt-4 text-[8px] tracking-[0.2em] text-[#5f7278]">
                  RECORD {String(i + 1).padStart(2, "0")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Industry experience */}
        <section className="rift-chapter bg-[var(--rift-ink)]">
          <div className="rift-section-top">
            <span>04 / INDUSTRY EXPERIENCE</span>
            <span>EXPERIENCE LOG</span>
          </div>

          <div className="mt-14 space-y-10">
            {experience.map((exp) => (
              <div
                key={exp.company + exp.period}
                className="rift-reveal grid gap-6 border-b border-[var(--rift-line)] pb-10 md:grid-cols-[30%_70%]"
              >
                <div>
                  <p className="rift-label text-[9px] tracking-[0.18em] text-[#7f9499]">{exp.period}</p>
                  <p className="mt-3 text-[20px] text-[var(--rift-paper)]">{exp.company}</p>
                  <p className="rift-label mt-2 text-[9px] tracking-[0.14em] text-[#95a3a7]">{exp.role}</p>
                </div>
                <p className="max-w-[640px] text-[14px] leading-[1.95] text-[#95a3a7]">{exp.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Certificates */}
        <section className="rift-chapter bg-[#091218]">
          <div className="rift-section-top">
            <span>05 / VERIFIED CREDENTIALS</span>
            <span>{certificates.length} ITEMS</span>
          </div>

          <div className="mt-14 grid gap-px border-t border-[var(--rift-line)] sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert, i) => (
              <div
                key={cert.name}
                className="rift-reveal group flex items-start justify-between gap-4 border-b border-r border-[var(--rift-line)] p-6 transition-colors hover:bg-[#0d1a22]"
              >
                <div>
                  <p className="rift-label text-[8px] tracking-[0.2em] text-[#5f7278]">
                    CREDENTIAL {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-3 text-[17px] text-[var(--rift-paper)]">{cert.name}</p>
                  <p className="rift-label mt-2 text-[9px] leading-[1.8] tracking-[0.1em] text-[#8d999b] normal-case">
                    {cert.desc}
                  </p>
                </div>
                <span className="text-[16px] text-[#7f9499] transition-colors group-hover:text-[var(--rift-accent)]" aria-hidden="true">
                  ↗
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Stack arsenal */}
        <section className="rift-chapter bg-[var(--rift-ink)] pb-24">
          <div className="rift-section-top">
            <span>06 / FULL STACK ARSENAL</span>
            <span>{skills.length} CORE TECHNOLOGIES</span>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-3 gap-y-3">
            {techStackItems.map((tech) => (
              <div
                key={tech.name}
                className="group flex items-center gap-3 border border-[var(--rift-line)] px-4 py-2.5 transition-colors hover:border-[#a7aaa2]"
              >
                <Image
                  src={tech.src}
                  alt=""
                  width={18}
                  height={18}
                  sizes="18px"
                  className="opacity-60 grayscale transition-opacity group-hover:opacity-100"
                />
                <span className="rift-label text-[9px] tracking-[0.14em] text-[#95a3a7] transition-colors group-hover:text-[var(--rift-paper)]">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <RiftFooter />
      </main>
    </RiftMotionScope>
  );
}

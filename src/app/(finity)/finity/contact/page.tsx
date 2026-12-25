import type { Metadata } from "next";
import { finityProfile } from "@/lib/finity-data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Muhammad Mufid Arhaburrizky.",
};

export default function FinityContactPage() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center bg-[#ededed] px-6 pb-24 pt-28 text-center">
      <p className="finity-display text-[clamp(34px,5vw,64px)]">Mufid.</p>

      <dl className="mt-12 space-y-8">
        <div>
          <dt className="finity-label">New inquiries</dt>
          <dd className="mt-2">
            <a
              href={`mailto:${finityProfile.email}`}
              className="text-[clamp(19px,2.4vw,30px)] font-medium break-all hover:underline"
            >
              {finityProfile.email}
            </a>
          </dd>
        </div>

        <div>
          <dt className="finity-label">Social media</dt>
          <dd className="mt-2 flex flex-col gap-1">
            {finityProfile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[clamp(19px,2.4vw,30px)] font-medium hover:underline"
              >
                {social.label}
              </a>
            ))}
          </dd>
        </div>
      </dl>
    </main>
  );
}

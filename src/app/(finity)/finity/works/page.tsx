import type { Metadata } from "next";
import { FinityMotionScope } from "@/components/finity/FinityMotionScope";
import FinityWorksList from "@/components/finity/FinityWorksList";
import { finityProjects } from "@/lib/finity-data";

export const metadata: Metadata = {
  title: "Works",
  description:
    "Selected projects by Muhammad Mufid Arhaburrizky across web, desktop, AI, and developer tooling.",
};

export default function FinityWorksPage() {
  return (
    <FinityMotionScope>
      <main className="bg-white px-6 pb-28 pt-24 md:px-16">
        <h1 className="finity-display finity-reveal text-center text-[clamp(52px,11vw,150px)]">
          Our works
        </h1>
        <div className="mt-16">
          <FinityWorksList projects={finityProjects} />
        </div>
      </main>
    </FinityMotionScope>
  );
}

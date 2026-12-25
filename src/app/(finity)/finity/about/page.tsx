import type { Metadata } from "next";
import FinityAbout from "@/components/finity/FinityAbout";
import { FinityMotionScope } from "@/components/finity/FinityMotionScope";

export const metadata: Metadata = {
  title: "About",
  description: "Background, principles, and expertise of Muhammad Mufid Arhaburrizky.",
};

export default function FinityAboutPage() {
  return (
    <FinityMotionScope>
      <main>
        <FinityAbout />
      </main>
    </FinityMotionScope>
  );
}

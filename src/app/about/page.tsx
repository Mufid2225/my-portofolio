import type { Metadata } from "next";
import { Biography as AboutClient } from "@/components/studio/Pages";

export const metadata: Metadata = {
  title: "About",
  description:
    "Profil, latar belakang pendidikan, pengalaman industri, sertifikat, dan tech stack Muhammad Mufid Arhaburrizky.",
};

export default function AboutPage() {
  return <AboutClient />;
}

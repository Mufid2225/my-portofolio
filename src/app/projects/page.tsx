import type { Metadata } from "next";
import { Archive as ProjectsClient } from "@/components/studio/Pages";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Kumpulan project web, aplikasi desktop Electron, sistem akademik, bot AI, dan platform eksperimental yang dibangun Muhammad Mufid Arhaburrizky.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}

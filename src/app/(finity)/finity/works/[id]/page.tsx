import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FinityWorkDetail from "@/components/finity/FinityWorkDetail";
import { finityProjects } from "@/lib/finity-data";

interface PageProps {
  params: Promise<{ id: string }>;
}

// Only this URL space owns `/finity/works/*` params; Classic and Rift own theirs.
export const dynamicParams = false;

export function generateStaticParams() {
  return finityProjects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = finityProjects.find((item) => item.id === id);

  if (!project) {
    return { title: "Work Not Found" };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [{ url: project.image, alt: project.title }],
    },
  };
}

export default async function FinityWorkPage({ params }: PageProps) {
  const { id } = await params;
  const project = finityProjects.find((item) => item.id === id);

  if (!project) {
    notFound();
  }

  return <FinityWorkDetail project={project} />;
}

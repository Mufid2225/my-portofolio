import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectContent, projects } from "@/lib/data";
import { RiftProjectDetail } from "@/components/rift/RiftProjectDetail";
import { RiftMotionScope } from "@/components/rift/RiftMotionScope";
import { RiftFooter } from "@/components/rift/RiftSections";

interface PageProps {
  params: Promise<{ id: string }>;
}

// `/rift/projects/*` owns its own params, separate from the classic route group.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) return { title: "Record Not Found" };

  const content = getProjectContent(project, "en");

  return {
    title: content.title,
    description: content.description,
    openGraph: {
      title: content.title,
      description: content.description,
      images: [{ url: project.image, alt: content.title }],
    },
  };
}

export default async function RiftProjectPage({ params }: PageProps) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) notFound();

  const index = projects.findIndex((p) => p.id === id);

  return (
    <RiftMotionScope>
      <main className="overflow-clip pt-24">
        <nav className="rift-label mx-6 mb-8 flex flex-wrap items-center gap-2 text-[9px] tracking-[0.18em] md:mx-[5.4%]" aria-label="Breadcrumb">
          <Link href="/rift" className="transition-colors hover:text-white">
            ROOT
          </Link>
          <span className="text-[#5f7278]">&gt;</span>
          <Link href="/rift/projects" className="transition-colors hover:text-white">
            ARCHIVE
          </Link>
          <span className="text-[#5f7278]">&gt;</span>
          <span className="text-[var(--rift-paper)]">{getProjectContent(project, "en").title.toUpperCase()}</span>
        </nav>

        <RiftProjectDetail project={project} index={index} />
        <RiftFooter />
      </main>
    </RiftMotionScope>
  );
}

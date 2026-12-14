import type { Metadata } from "next";
import { RiftHeader } from "@/components/rift/RiftHeader";

export const metadata: Metadata = {
  title: {
    default: "Muhammad Mufid Arhaburrizky — Portfolio",
    template: "%s | Mufid // Portfolio",
  },
  description:
    "Portfolio of Muhammad Mufid Arhaburrizky — frontend engineering, desktop applications, and local-first AI.",
  openGraph: {
    title: "Muhammad Mufid Arhaburrizky — Portfolio",
    description:
      "Frontend engineering, desktop applications, and local-first AI.",
    images: [{ url: "/rift/og-rift.jpg", width: 1200, height: 630, alt: "Muhammad Mufid Arhaburrizky" }],
  },
  alternates: {
    canonical: "/rift",
  },
};

export default function RiftLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="rift min-h-screen">
      <RiftHeader />
      {children}
    </div>
  );
}

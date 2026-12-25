import type { Metadata } from "next";
import "lenis/dist/lenis.css";
import FinityNav from "@/components/finity/FinityNav";

export const metadata: Metadata = {
  title: {
    default: "Mufid — Portfolio",
    template: "%s | Mufid",
  },
  description:
    "Portfolio of Muhammad Mufid Arhaburrizky — frontend engineering, desktop applications, and local-first AI.",
  openGraph: {
    title: "Mufid — Portfolio",
    description:
      "Frontend engineering, desktop applications, and local-first AI.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Muhammad Mufid Arhaburrizky" }],
  },
  alternates: {
    canonical: "/finity",
  },
};

export default function FinityLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="finity min-h-screen">
      <FinityNav />
      {children}
    </div>
  );
}

import type { Metadata } from "next";
import { HeroJourney } from "@/components/rift/HeroJourney";
import {
  RiftAbout,
  RiftArchive,
  RiftCapabilities,
  RiftContact,
  RiftFooter,
  RiftIntro,
} from "@/components/rift/RiftSections";
import { RiftMotionScope } from "@/components/rift/RiftMotionScope";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Frontend engineering, desktop applications, and local-first AI by Muhammad Mufid Arhaburrizky.",
};

export default function RiftHomePage() {
  return (
    <RiftMotionScope>
      <main className="overflow-clip">
        <HeroJourney />
        <RiftIntro />
        <RiftAbout />
        <RiftCapabilities />
        <RiftArchive />
        <RiftContact />
        <RiftFooter />
      </main>
    </RiftMotionScope>
  );
}

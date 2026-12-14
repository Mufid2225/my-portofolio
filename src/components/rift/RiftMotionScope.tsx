"use client";

import { useRiftReveals } from "@/components/rift/useRiftMotion";

/**
 * Mounts the scroll-reveal observer for a whole Rift page.
 * Kept as a client wrapper so the pages themselves stay server components.
 */
export function RiftMotionScope({ children }: { children: React.ReactNode }) {
  useRiftReveals();
  return <>{children}</>;
}

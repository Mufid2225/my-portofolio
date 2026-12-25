"use client";

import { useFinityReveals } from "./useFinityMotion";

/**
 * Mounts the scroll-reveal observer for a whole Finity page.
 * Kept as a client wrapper so pages themselves stay server components.
 */
export function FinityMotionScope({ children }: { children: React.ReactNode }) {
  useFinityReveals();
  return <>{children}</>;
}

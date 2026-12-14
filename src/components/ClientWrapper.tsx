"use client";

import { ToastProvider } from "@/components/ui/toast";
import { LanguageProvider } from "@/context/LanguageContext";

/** Language + toast providers shared by every route group. */
export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <ToastProvider>{children}</ToastProvider>
    </LanguageProvider>
  );
}



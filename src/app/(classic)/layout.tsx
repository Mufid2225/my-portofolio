import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Crosshair from "@/components/ui/crosshair";

/**
 * Shell for the original Cyber-Terminal design.
 * Kept intact so `/`, `/projects`, `/projects/[id]`, `/about` and `/debug`
 * keep rendering exactly as before while the Rift design lives beside it.
 */
export default function ClassicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Crosshair color="rgba(255, 255, 255, 0.75)" />
      <Navbar />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />
    </>
  );
}

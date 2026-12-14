"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { RiftEmblem } from "@/components/rift/RiftBrand";
import { riftNav } from "@/lib/rift-data";
import { cn } from "@/lib/utils";

export function RiftHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/rift" ? pathname === "/rift" : pathname.startsWith(href);

  return (
    <header className="absolute inset-x-0 top-0 z-20 flex h-20 items-center justify-between gap-6 px-[6%] md:h-[90px] md:px-[3.1%]">
      <div className="flex items-center gap-3 md:gap-[30px]">
        <Link
          href="/rift"
          className="flex items-center gap-3 text-[12px] tracking-[0.32em] text-[var(--rift-paper)] md:text-[17px] md:tracking-[0.5em]"
          aria-label="Portfolio home"
        >
          <RiftEmblem className="h-11 w-7 md:h-[57px] md:w-9" />
          <span className="whitespace-nowrap font-[var(--rift-body)] font-light uppercase">
            Mufid&nbsp;//&nbsp;Portfolio
          </span>
        </Link>
      </div>

      <nav
        className={cn(
          "absolute left-[6%] right-[6%] top-[80px] flex flex-col gap-1 border border-[var(--rift-line)] bg-[#070f14]/95 p-4",
          "md:static md:flex-row md:items-center md:gap-[clamp(24px,3.5vw,64px)] md:border-0 md:bg-transparent md:p-0",
          open ? "flex" : "hidden md:flex",
        )}
        aria-label="Main navigation"
      >
        {riftNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={cn(
              "rift-label relative py-3 text-[11px] tracking-[0.25em] transition-colors",
              isActive(item.href)
                ? "text-[var(--rift-paper)]"
                : "text-[#9ca8ac] hover:text-white",
            )}
          >
            {item.label.toUpperCase()}
            {isActive(item.href) && (
              <span className="absolute inset-x-0 -bottom-0.5 h-px bg-[var(--rift-accent)] md:hidden" />
            )}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="hidden items-center gap-7 whitespace-nowrap rounded-[30px] border border-[#c9ccc8] px-6 py-3.5 text-[10px] tracking-[0.2em] text-[var(--rift-paper)] uppercase transition-colors hover:bg-[var(--rift-paper)] hover:text-[var(--rift-ink)] md:flex"
        >
          Classic design
          <span aria-hidden="true">↗</span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          className="-mr-2 p-2 text-[22px] leading-none text-[var(--rift-paper)] md:hidden"
        >
          {open ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { finityNav } from "@/lib/finity-data";

const thumbnails = [
  "/projects/sipena/sipena.webp",
  "/profile/avatar.webp",
  "/projects/kasir-app/1login-page.webp",
];

export default function FinityNav() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    // The panel covers the face of the page; a click elsewhere dismisses it.
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && !target.closest("#finity-navigation-panel") && !target.closest("button[aria-controls='finity-navigation-panel']")) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div className="finity-nav-wrap">
      <button
        ref={toggleRef}
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="finity-navigation-panel"
        onClick={() => setOpen((value) => !value)}
        className="grid h-[54px] w-[54px] place-items-center rounded-full border border-white/30 bg-[#d4d4d4] text-[#111] shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {open ? (
          <span aria-hidden="true" className="text-xl leading-none">
            ×
          </span>
        ) : (
          <span aria-hidden="true" className="flex flex-col gap-1">
            <i className="block h-px w-4 bg-current" />
            <i className="block h-px w-4 bg-current" />
          </span>
        )}
      </button>

      {open && (
        <div
          id="finity-navigation-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="absolute left-1/2 top-0 w-[min(100%,460px)] -translate-x-1/2 rounded-[30px] border border-white/35 bg-[#929292]/95 p-2 shadow-2xl"
        >
          <div className="flex items-center justify-between rounded-xl bg-[#1b1b1b] px-5 py-4 text-white">
            <span className="finity-display text-2xl normal-case">
              Mufid<span className="italic">.</span>
            </span>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => {
                setOpen(false);
                toggleRef.current?.focus();
              }}
              className="text-xl leading-none"
            >
              ×
            </button>
          </div>

          <ul className="mt-2">
            {finityNav.filter((item) => item.href !== "/finity/contact").map((item, index) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-5 border-t border-black/15 px-3 py-3 text-[#101010] transition-colors last:border-b hover:bg-black/5 focus-visible:bg-black/5"
                >
                  <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-black">
                    <Image
                      src={thumbnails[index]}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </span>
                  <span className="text-[17px] font-medium">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/finity/contact"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-xl bg-[#0d0d0d] px-5 py-4 text-center text-sm font-medium text-white transition-colors hover:bg-[#232323]"
          >
            Contact Us
          </Link>
        </div>
      )}
    </div>
  );
}

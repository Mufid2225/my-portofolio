"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { socialLinks } from "@/lib/data";

export const margin = "px-6 md:px-10 xl:px-[3.75vw]";
export const headline =
  "text-[clamp(34px,4.28vw,88px)] leading-[1.12] tracking-[-0.055em]";
export const intro =
  "text-[clamp(27px,3.15vw,56px)] leading-[1.2] tracking-[-0.05em]";
export const resume = socialLinks.cvUrl;

const socials = {
  GitHub: socialLinks.github,
  Instagram: socialLinks.instagram,
  Telegram: socialLinks.telegram,
  Spotify: socialLinks.spotify,
};

export default function Studio({ children }: { children: ReactNode }) {
  const path = usePathname();
  const { language, toggleLanguage } = useLanguage();
  const en = language === "en";
  const [dark, setDark] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [frost, setFrost] = useState(true);
  const [contact, setContact] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  const links = {
    "/": en ? "Home" : "Beranda",
    "/projects": en ? "Case Studies" : "Proyek",
    "/#playground": "Playground",
    "/about": en ? "About" : "Tentang",
  };
  useEffect(() => {
    let previous = window.scrollY;
    function scroll() {
      const y = window.scrollY;
      setDark(path === "/" && y > window.innerHeight * 0.34);
      if (Math.abs(y - previous) > 6 || y < 60) {
        setHidden(y > 80 && y > previous);
        previous = y;
      }
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, [path]);
  function open(isContact: boolean) {
    setContact(isContact);
    dialog.current?.showModal();
  }
  const brand = (
    <div className="flex items-center gap-3.5">
      <Link
        href="/"
        onClick={() => dialog.current?.close()}
        className="font-bold"
      >
        Made by Mufid
      </Link>
      <button
        type="button"
        aria-label="Frost"
        aria-pressed={frost}
        onClick={() => setFrost(!frost)}
        className="relative h-5 w-9 cursor-pointer rounded-full bg-current"
      >
        <span
          className={`absolute top-0 left-0 grid size-5 place-items-center text-sm text-white mix-blend-difference transition-transform ${frost ? "translate-x-4" : ""}`}
        >
          ❄
        </span>
      </button>
    </div>
  );
  const email = (
    <a
      className="break-all opacity-65 hover:opacity-100"
      href={"mailto:" + socialLinks.email}
    >
      {socialLinks.email}
    </a>
  );
  return (
    <div
      data-frost={frost}
      className={`group/studio min-h-screen overflow-clip tracking-[-.035em] transition-colors duration-700 motion-reduce:transition-none ${dark ? "bg-[#0b0b0b] text-white" : "bg-[#f5f5f3] text-[#190e07]"}`}
    >
      <header
        className={`${margin} fixed inset-x-0 top-0 z-30 flex h-[74px] items-center justify-between bg-inherit font-medium transition-transform duration-500 focus-within:translate-y-0 motion-reduce:transition-none ${hidden ? "-translate-y-full" : ""}`}
      >
        {brand}
        <div className="flex items-center gap-2">
          <button
            className="cursor-pointer hover:opacity-60"
            onClick={() => open(true)}
          >
            {en ? "Contact" : "Kontak"}
          </button>
          <button
            aria-label="Menu"
            className="grid size-12 cursor-pointer content-center justify-center gap-[5px]"
            onClick={() => open(false)}
          >
            <span className="h-[1.5px] w-6 bg-current" />
            <span className="h-[1.5px] w-6 bg-current" />
          </button>
        </div>
      </header>
      <dialog
        ref={dialog}
        className={`fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-[#111] text-white opacity-100 transition-opacity duration-300 starting:opacity-0 backdrop:bg-transparent`}
      >
        <div className={margin + " flex h-[74px] items-center justify-between"}>
          {contact ? <strong>{en ? "Contact" : "Kontak"}</strong> : brand}
          <button
            aria-label="Close"
            onClick={() => dialog.current?.close()}
            className="size-12 cursor-pointer text-4xl font-extralight"
          >
            ×
          </button>
        </div>
        <nav
          className="flex min-h-[75dvh] flex-col items-center justify-center gap-4 px-6 text-center"
          onClick={(e) => {
            if ((e.target as Element).closest("a")) dialog.current?.close();
          }}
        >
          {Object.entries(contact ? socials : links).map(([key, value]) => (
            <Link
              className={
                headline +
                " transition hover:opacity-50 motion-safe:starting:translate-y-4"
              }
              key={key}
              href={contact ? value : key}
              target={contact ? "_blank" : undefined}
              rel={contact ? "noopener noreferrer" : undefined}
            >
              {contact ? key : value}
            </Link>
          ))}
          <div className="mt-12">{email}</div>
          <button
            onClick={toggleLanguage}
            className="cursor-pointer text-sm underline underline-offset-4"
          >
            {en ? "Bahasa Indonesia" : "English"}
          </button>
        </nav>
      </dialog>
      <motion.main
        key={path}
        initial={reduce ? false : { y: 12 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>
      <footer
        className={
          margin +
          " mt-32 grid gap-8 border-t border-current/15 py-14 sm:grid-cols-3"
        }
      >
        <Link href="/" className="font-bold">
          Made by Mufid
        </Link>
        <div className="grid gap-2">
          {Object.entries(links)
            .slice(1)
            .map(([url, label]) => (
              <Link key={url} href={url}>
                {label}
              </Link>
            ))}
        </div>
        <div className="grid gap-2">
          {email}
          {Object.entries(socials).map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer">
              {name}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}

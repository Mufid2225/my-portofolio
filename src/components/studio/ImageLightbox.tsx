"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";

interface ImageLightboxProps {
  src: string;
  alt: string;
  children: ReactNode;
  className?: string;
  sizes: string;
}

export default function ImageLightbox({
  src,
  alt,
  children,
  className,
  sizes,
}: ImageLightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-label={`Buka gambar: ${alt}`}
        onClick={() => dialog.current?.showModal()}
        className={className}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-black/95 p-5 text-white backdrop:bg-black/90"
      >
        <button
          type="button"
          autoFocus
          aria-label="Tutup gambar"
          onClick={() => dialog.current?.close()}
          className="absolute top-4 right-4 z-10 grid size-12 cursor-pointer place-items-center rounded-full bg-white/15 text-3xl leading-none hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white"
        >
          ×
        </button>
        <div className="relative h-full w-full">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            className="object-contain"
          />
        </div>
      </dialog>
    </>
  );
}

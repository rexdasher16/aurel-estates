"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { PropertyImage } from "@/data/properties";
import { disclosure } from "@/lib/config";
import CroppedImage from "./ui/CroppedImage";

export default function PropertyGallery({ images, title }: { images: PropertyImage[]; title: string }) {
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = (index: number, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setOpenIndex(index);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = (delta: number) => setOpenIndex((i) => (i === null ? i : (i + delta + images.length) % images.length));
  const current = openIndex === null ? null : images[openIndex];
  const main = images[active];

  return (
    <div>
      <button type="button" onClick={(e) => open(active, e.currentTarget)} aria-label={`Open larger photo: ${main.caption}`} className="relative block aspect-[16/10] w-full overflow-hidden bg-beige">
        <CroppedImage key={active} src={main.src} alt={main.alt} focus={main.focus} sizes="(min-width: 1024px) 760px, 100vw" preload={active === 0} />
      </button>
      <ul className="mt-3 grid grid-cols-3 gap-3" aria-label={`Photos of ${title}`}>
        {images.map((image, index) => (
          <li key={image.caption}>
            <button
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show photo: ${image.caption}`}
              aria-pressed={active === index}
              className={`relative block aspect-[16/10] w-full overflow-hidden border-2 transition-colors ${active === index ? "border-gold-deep" : "border-transparent hover:border-taupe"}`}
            >
              <CroppedImage src={image.src} alt="" focus={image.focus} sizes="250px" />
            </button>
          </li>
        ))}
      </ul>
      <p className="muted mt-3 text-xs">{disclosure.images}</p>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={`Photo viewer for ${title}`}
        onClose={() => {
          setOpenIndex(null);
          triggerRef.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {current ? (
          <div className="flex h-full w-full flex-col items-center justify-center p-4 sm:p-8">
            <button type="button" onClick={close} aria-label="Close photo viewer" className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 hover:border-gold">
              <X size={20} aria-hidden="true" />
            </button>
            <div className="relative aspect-video w-full max-w-5xl overflow-hidden" style={{ maxHeight: "70dvh" }}>
              <CroppedImage src={current.src} alt={current.alt} focus={current.focus} sizes="100vw" />
            </div>
            <p className="mt-4 text-center text-sm">
              {current.caption} <span className="muted">· {openIndex! + 1} / {images.length}</span>
            </p>
            <p className="muted mt-1 text-center text-xs">{disclosure.images}</p>
            <div className="mt-4 flex gap-3">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 hover:border-gold">
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 hover:border-gold">
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}

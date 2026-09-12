"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function Gallery({ images, name }: { images: string[]; name: string }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);

  const openAt = (i: number) => { setCurrent(i); setOpen(true); };
  const next = () => setCurrent((c) => (c + 1) % images.length);
  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);

  return (
    <>
      <div className="grid grid-cols-4 grid-rows-2 gap-3 h-[420px] md:h-[520px] overflow-hidden rounded-[28px]">
        <button
          onClick={() => openAt(0)}
          className="col-span-4 md:col-span-2 md:row-span-2 relative overflow-hidden group"
        >
          <img
            src={images[0]}
            alt={`${name} — image principale`}
            className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
        </button>
        {images.slice(1, 5).map((src, i) => (
          <button
            key={i}
            onClick={() => openAt(i + 1)}
            className="hidden md:block relative overflow-hidden group"
          >
            <img
              src={src}
              alt={`${name} — image ${i + 2}`}
              className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            {i === 3 && images.length > 5 && (
              <span className="absolute inset-0 grid place-items-center bg-ink-900/50 text-cream text-xs font-medium tracking-[0.3em] uppercase">
                + {images.length - 5} photos
              </span>
            )}
          </button>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-[70] bg-ink-900/95 backdrop-blur-sm flex items-center justify-center p-4" role="dialog">
          <button
            aria-label="Fermer"
            onClick={() => setOpen(false)}
            className="absolute top-5 right-5 inline-flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 text-cream hover:bg-cream hover:text-ink-900"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            aria-label="Précédent"
            onClick={prev}
            className="absolute left-4 md:left-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 text-cream hover:bg-cream hover:text-ink-900"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <img src={images[current]} alt="" className="max-h-[85vh] max-w-[92vw] object-contain rounded-xl" />
          <button
            aria-label="Suivant"
            onClick={next}
            className="absolute right-4 md:right-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 text-cream hover:bg-cream hover:text-ink-900"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-[0.3em] text-cream/70">
            {current + 1} / {images.length}
          </p>
        </div>
      )}
    </>
  );
}

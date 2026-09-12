"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=80",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=2400&q=80",
  "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=2400&q=80",
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6500);
    return () => clearInterval(id);
  }, []);

  const go = (dir: 1 | -1) =>
    setIndex((i) => (i + dir + slides.length) % slides.length);

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-cream pt-24 md:pt-28">
      {/* Corner ornaments */}
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-[560px] w-[560px] opacity-[0.08]">
        <FeatherSVG />
      </div>
      <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-24 h-[560px] w-[560px] opacity-[0.08] rotate-180">
        <FeatherSVG />
      </div>

      <div className="container-x relative grid gap-12 lg:grid-cols-12 items-center pb-16">
        <div className="lg:col-span-6 relative z-10 text-center lg:text-left">
          <div className="flex items-center gap-3 justify-center lg:justify-start">
            <span className="eyebrow-line" />
            <span className="eyebrow">Dakar <span className="dot" /> Sénégal</span>
            <span className="eyebrow-line" />
          </div>
          <h1 className="heading-hero mt-8">
            L'art de vous accompagner.
          </h1>
          <p className="subtitle mt-8 max-w-xl mx-auto lg:mx-0">
            Une conciergerie basée à Dakar, dédiée aux voyageurs qui cherchent
            un séjour rare et aux propriétaires qui cherchent un partenaire de
            confiance.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 justify-center lg:justify-start">
            <Link href="/apartments" className="btn-bronze">
              Découvrir nos appartements
            </Link>
            <Link href="/proprietaires" className="btn-outline">
              Confier mon bien
            </Link>
          </div>
          <div className="mt-14 flex items-center gap-2 justify-center lg:justify-start text-bronze">
            <span className="rule" />
            <span className="bullet-row">
              <span>PROXIMITÉ</span><span className="dot" /><span>FIABILITÉ</span><span className="dot" /><span>EXCELLENCE</span>
            </span>
            <span className="rule" />
          </div>
        </div>

        <div className="lg:col-span-6 relative">
          <div className="relative aspect-[4/5] w-full max-w-[560px] mx-auto rounded-[36px] overflow-hidden shadow-premium border border-bronze/20">
            <AnimatePresence mode="sync">
              <motion.img
                key={index}
                src={slides[index]}
                alt=""
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/50 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-cream">
              <div>
                <p className="text-[10px] uppercase tracking-[0.35em] text-cream/80">Sélection</p>
                <p className="font-serif italic text-xl mt-1">Adresses signature</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => go(-1)}
                  aria-label="Précédent"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream/15 backdrop-blur hover:bg-cream hover:text-ink-900 transition"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => go(1)}
                  aria-label="Suivant"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream/15 backdrop-blur hover:bg-cream hover:text-ink-900 transition"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
          {/* Badge */}
          <div className="hidden md:block absolute -bottom-8 -left-4 lg:-left-10 rounded-full bg-cream-50 border border-bronze/25 shadow-card px-6 py-4">
            <p className="text-[10px] uppercase tracking-[0.35em] text-bronze">Basée à Dakar</p>
            <p className="font-serif italic text-lg text-ink-800">Depuis toujours à vos côtés.</p>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-bronze">
        <span className="h-8 w-px bg-bronze/50" />
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-bronze/50">
          <ChevronRight className="h-4 w-4 rotate-90" />
        </span>
      </div>
    </section>
  );
}

function FeatherSVG() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full">
      <defs>
        <linearGradient id="feat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C9A66B" />
          <stop offset="100%" stopColor="#9C7A3C" />
        </linearGradient>
      </defs>
      <g fill="url(#feat)">
        <path d="M200 20 C 260 100, 300 170, 300 240 C 300 320, 250 372, 200 384 C 150 372, 100 320, 100 240 C 100 170, 140 100, 200 20 Z" />
      </g>
      <g stroke="#F5ECDF" strokeWidth="1" fill="none" opacity="0.7">
        <path d="M200 40 L 200 380" />
        {Array.from({ length: 14 }).map((_, i) => (
          <g key={i}>
            <path d={`M200 ${60 + i * 22} L ${160 - i * 2} ${80 + i * 22}`} />
            <path d={`M200 ${60 + i * 22} L ${240 + i * 2} ${80 + i * 22}`} />
          </g>
        ))}
      </g>
    </svg>
  );
}

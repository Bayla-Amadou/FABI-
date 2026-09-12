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
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-white pt-28 md:pt-32">
      <div className="container-x relative grid gap-14 lg:grid-cols-12 items-center pb-16">
        <div className="lg:col-span-6 relative z-10 text-center lg:text-left">
          <div className="flex items-center gap-3 justify-center lg:justify-start">
            <span className="eyebrow-line" />
            <span className="eyebrow">Dakar <span className="dot" /> Sénégal</span>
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
          <div className="mt-14 flex items-center gap-3 justify-center lg:justify-start">
            <span className="h-px w-8 bg-bronze" />
            <span className="bullet-row">
              <span>PROXIMITÉ</span><span className="dot" /><span>FIABILITÉ</span><span className="dot" /><span>EXCELLENCE</span>
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 relative">
          <div className="relative aspect-[4/5] w-full max-w-[560px] mx-auto rounded-2xl overflow-hidden shadow-premium">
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
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
              <div>
                <p className="text-[10px] uppercase tracking-[0.35em] text-white/80">Sélection</p>
                <p className="font-serif italic text-xl mt-1">Adresses signature</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => go(-1)}
                  aria-label="Précédent"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur hover:bg-white hover:text-ink-900 transition"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => go(1)}
                  aria-label="Suivant"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur hover:bg-white hover:text-ink-900 transition"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

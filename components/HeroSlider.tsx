"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=80",
    eyebrow: "Almadies · Dakar",
    title: "Votre séjour au Sénégal commence ici.",
    subtitle:
      "Des appartements soigneusement sélectionnés et une conciergerie pensée pour vous simplifier le séjour.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=2400&q=80",
    eyebrow: "Corniche Ouest · Dakar",
    title: "Une adresse. Une expérience. Un art de recevoir.",
    subtitle:
      "Résidences signature avec vue océan, service premium et accompagnement sur-mesure.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=2400&q=80",
    eyebrow: "Saly · Petite Côte",
    title: "Le Sénégal, avec la sérénité en plus.",
    subtitle:
      "Nous imaginons chaque détail pour que vous n'ayez plus qu'à profiter.",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 6500);
    return () => clearInterval(id);
  }, []);

  const go = (dir: 1 | -1) =>
    setIndex((i) => (i + dir + slides.length) % slides.length);

  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-night-900 text-ivory">
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={slides[index].image}
            alt=""
            className="h-full w-full object-cover animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-night-gradient" />
          <div className="absolute inset-0 bg-gradient-to-b from-night-900/70 via-transparent to-night-900/80" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex h-full items-center">
        <div className="container-x">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl"
            >
              <span className="eyebrow-light">
                <span className="divider-gold" />
                {slides[index].eyebrow}
              </span>
              <h1 className="heading-xl mt-6 text-balance">
                {slides[index].title}
              </h1>
              <p className="mt-6 max-w-xl text-lg md:text-xl text-ivory/85 leading-relaxed">
                {slides[index].subtitle}
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/apartments" className="btn-gold">
                  Découvrir nos appartements
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/proprietaires" className="btn-outline-light">
                  Confier mon bien
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute bottom-10 left-0 right-0 z-10">
        <div className="container-x flex items-center justify-between">
          <div className="flex items-center gap-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Aller au slide ${i + 1}`}
                className={`h-[3px] transition-all duration-500 ${
                  i === index ? "w-14 bg-gold" : "w-8 bg-ivory/40"
                }`}
              />
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => go(-1)}
              aria-label="Précédent"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 hover:bg-ivory hover:text-night-800 transition-all"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Suivant"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 hover:bg-ivory hover:text-night-800 transition-all"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

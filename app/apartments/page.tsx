import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ApartmentCard from "@/components/ApartmentCard";
import Reveal from "@/components/Reveal";
import { apartments } from "@/lib/apartments";

export const metadata: Metadata = {
  title: "Nos appartements",
  description:
    "Découvrez notre sélection d'appartements haut de gamme au Sénégal — Dakar, Almadies, Corniche, Saly.",
};

export default function ApartmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Catalogue FABI"
        title="Nos appartements au Sénégal."
        description="Une collection intime d'adresses signature, choisies pour leur emplacement, leur design et leur âme."
      />
      <section className="py-16 md:py-20">
        <div className="container-x">
          <div className="flex flex-wrap justify-center gap-2">
            {["Toutes", "Dakar", "Almadies", "Corniche", "Saly"].map((f, i) => (
              <button
                key={f}
                className={`rounded-full border px-5 py-2.5 text-[11px] uppercase tracking-[0.28em] transition-all ${
                  i === 0
                    ? "border-bronze bg-bronze text-cream-50"
                    : "border-bronze/40 text-ink-700 hover:border-bronze hover:text-bronze"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {apartments.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.08}>
                <ApartmentCard apartment={a} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

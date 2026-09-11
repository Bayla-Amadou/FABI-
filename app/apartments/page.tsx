import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ApartmentCard from "@/components/ApartmentCard";
import Reveal from "@/components/Reveal";
import { apartments } from "@/lib/apartments";

export const metadata: Metadata = {
  title: "Nos appartements",
  description:
    "Découvrez notre sélection d'appartements haut de gamme au Sénégal — Dakar, Almadies, Corniche Ouest, Saly.",
};

export default function ApartmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Catalogue FABI"
        title="Nos appartements au Sénégal."
        description="Une collection intime d'adresses signature, choisies pour leur emplacement, leur design et leur âme."
        image="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=2400&q=80"
      />
      <section className="py-20 md:py-28">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="text-sm text-night-800/60">
                {apartments.length} résidence{apartments.length > 1 ? "s" : ""} disponibles
              </p>
              <h2 className="heading-md mt-2">Trouvez votre prochaine adresse.</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Toutes", "Dakar", "Almadies", "Corniche", "Saly"].map((f, i) => (
                <button
                  key={f}
                  className={`rounded-full border px-4 py-2 text-xs uppercase tracking-widest transition-all ${
                    i === 0
                      ? "border-night-800 bg-night-800 text-ivory"
                      : "border-night-800/15 text-night-800/70 hover:border-night-800"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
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

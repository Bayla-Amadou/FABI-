import type { Metadata } from "next";
import Link from "next/link";
import {
  Plane, Car, Sparkles, ShoppingBag, UtensilsCrossed, Baby,
  HeartHandshake, Camera, Music, Wine, KeyRound, Headset,
  MessageCircle, Briefcase,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services voyageurs",
  description:
    "Transferts, chauffeur privé, chef à domicile, excursions, assistance. Un accompagnement premium tout au long de votre séjour au Sénégal.",
};

const services = [
  { icon: Plane, title: "Transfert aéroport", text: "Accueil à Blaise Diagne, véhicule climatisé, chauffeur privé." },
  { icon: Car, title: "Chauffeur privé", text: "À la demi-journée, à la journée ou pour tout votre séjour." },
  { icon: KeyRound, title: "Location de voiture", text: "Véhicules récents, assurance premium, livraison sur place." },
  { icon: Sparkles, title: "Ménage supplémentaire", text: "À la demande, changement de linge, préparation avant invités." },
  { icon: ShoppingBag, title: "Courses avant arrivée", text: "Frigo garni selon vos goûts pour votre premier soir." },
  { icon: UtensilsCrossed, title: "Chef à domicile", text: "Dîner privatif signé par un chef local ou international." },
  { icon: HeartHandshake, title: "Assistance pendant le séjour", text: "Un conseiller unique, disponible 7j/7." },
  { icon: Camera, title: "Séance photo souvenir", text: "Un photographe pour immortaliser votre séjour au Sénégal." },
  { icon: Music, title: "Excursions & expériences", text: "Gorée, Lac Rose, Saint-Louis, Sine-Saloum : nous imaginons votre programme." },
  { icon: Wine, title: "Événements privés", text: "Anniversaires, mariages, séminaires : nous coordonnons chaque détail." },
  { icon: Baby, title: "Baby-sitting & nurserie", text: "Personnel de confiance, formé et discret, pour vos enfants." },
  { icon: Headset, title: "Voyages sur-mesure", text: "Nous composons votre itinéraire à travers le Sénégal." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Pour les voyageurs"
        title="Votre séjour, pensé dans les détails."
        description="Location d'appartements, transfert aéroport, chauffeur privé et services de conciergerie : tout est organisé pour faciliter votre séjour à Dakar."
      />

      <section className="py-16 md:py-24">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-5xl card-bronze">
              <div className="icon-circle-lg"><Briefcase className="h-8 w-8" strokeWidth={1.4} /></div>
              <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {services.map((s, i) => (
                  <Reveal key={s.title} delay={i * 0.04}>
                    <div className="flex gap-5">
                      <div className="shrink-0 grid h-12 w-12 place-items-center rounded-full bg-cream-200/70 text-bronze">
                        <s.icon className="h-5 w-5" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-lg text-ink-900">{s.title}</h4>
                        <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">{s.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
              <div className="mt-10 flex items-center justify-center gap-2 text-bronze">
                <span className="h-px w-8 bg-bronze" />
                <span className="bullet-row">
                  <span>LOCATIONS</span><span className="dot" /><span>TRANSFERTS</span><span className="dot" /><span>CHAUFFEUR</span>
                </span>
                <span className="h-px w-8 bg-bronze" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-x text-center max-w-2xl mx-auto">
          <h3 className="heading-md">Une envie particulière ?</h3>
          <p className="subtitle mt-6">Dites-nous ce que vous imaginez. Nous vous répondons dans la journée.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-bronze">Nous contacter</Link>
            <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

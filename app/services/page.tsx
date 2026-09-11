import type { Metadata } from "next";
import Link from "next/link";
import {
  Plane,
  Car,
  Sparkles,
  ShoppingBag,
  UtensilsCrossed,
  Baby,
  HeartHandshake,
  Camera,
  Music,
  Wine,
  KeyRound,
  Headset,
  ArrowRight,
  MessageCircle,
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
  {
    icon: Plane,
    title: "Transfert aéroport",
    text: "Accueil à l'aéroport Blaise Diagne, véhicule climatisé, chauffeur privé — de la sortie de l'avion à votre porte.",
  },
  {
    icon: Car,
    title: "Chauffeur privé",
    text: "Un chauffeur à la demi-journée, à la journée ou pour tout votre séjour, discret et connaisseur.",
  },
  {
    icon: KeyRound,
    title: "Location de voiture",
    text: "Sélection de véhicules récents, assurance premium, livraison sur place.",
  },
  {
    icon: Sparkles,
    title: "Ménage supplémentaire",
    text: "Ménage à la demande, changement de linge, préparation de l'appartement avant vos invités.",
  },
  {
    icon: ShoppingBag,
    title: "Courses avant arrivée",
    text: "Un frigo garni selon vos goûts et vos habitudes pour votre premier soir.",
  },
  {
    icon: UtensilsCrossed,
    title: "Chef à domicile",
    text: "Dîner privatif signé par un chef local ou international, dressage inclus.",
  },
  {
    icon: HeartHandshake,
    title: "Assistance pendant le séjour",
    text: "Un conseiller unique, disponible en français, 7 jours sur 7.",
  },
  {
    icon: Camera,
    title: "Séance photo souvenir",
    text: "Un photographe pour immortaliser votre séjour au Sénégal.",
  },
  {
    icon: Music,
    title: "Excursions & expériences",
    text: "Île de Gorée, Lac Rose, Saint-Louis, Sine-Saloum : nous imaginons votre programme.",
  },
  {
    icon: Wine,
    title: "Événements privés",
    text: "Anniversaires, mariages, séminaires : nous coordonnons chaque détail.",
  },
  {
    icon: Baby,
    title: "Baby-sitting & nurserie",
    text: "Personnel de confiance, formé et discret, pour vos enfants.",
  },
  {
    icon: Headset,
    title: "Voyages sur-mesure",
    text: "Nous composons votre itinéraire à travers le Sénégal, du choix des adresses à la logistique.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services voyageurs"
        title="Nous imaginons chaque instant de votre séjour."
        description="Parce qu'un voyage d'exception se lit dans les détails, nos conseillers orchestrent chaque prestation, avec discrétion et exigence."
        image="https://images.unsplash.com/photo-1519974719765-e6559eac2575?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Notre carte"
            title="Une conciergerie sur-mesure, à la mesure de vos envies."
            description="Cette carte est indicative — dites-nous ce dont vous avez besoin, nous le rendons possible."
          />

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className="group h-full rounded-2xl border border-night-800/10 bg-white p-8 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-premium">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sand-100 text-gold-dark transition-transform duration-500 group-hover:scale-110">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl text-night-800">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm text-night-800/70 leading-relaxed">
                    {s.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-night-800 text-ivory">
        <div className="container-x flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="max-w-2xl">
            <span className="eyebrow-light">
              <span className="divider-gold" /> Parlons de votre séjour
            </span>
            <h3 className="heading-md mt-4">
              Dites-nous ce que vous imaginez. Nous vous répondons dans la journée.
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn-gold">
              Nous contacter <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

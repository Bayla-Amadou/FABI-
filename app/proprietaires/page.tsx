import type { Metadata } from "next";
import {
  Camera,
  BarChart3,
  Building2,
  Headset,
  Sparkles,
  ShieldCheck,
  MessageCircle,
  Phone,
  ArrowRight,
  ClipboardCheck,
  TrendingUp,
  Users,
  KeyRound,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import OwnerForm from "@/components/OwnerForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Confier mon bien",
  description:
    "FABI gère votre appartement au Sénégal de A à Z : photos, annonces, tarification, réservations, check-in, ménage, reporting. Vous attendez, nous nous occupons du reste.",
};

const services = [
  {
    icon: Camera,
    title: "Photos & mise en scène",
    text: "Un reportage professionnel qui donne envie de réserver dès la première image.",
  },
  {
    icon: Building2,
    title: "Optimisation Airbnb & Booking",
    text: "Création ou refonte de vos annonces sur toutes les plateformes, avec un positionnement premium.",
  },
  {
    icon: BarChart3,
    title: "Tarification dynamique",
    text: "Prix ajustés en temps réel selon la demande, la saison et l'événementiel local.",
  },
  {
    icon: Users,
    title: "Gestion des réservations",
    text: "Sélection, validation et suivi des voyageurs pour préserver votre bien.",
  },
  {
    icon: Headset,
    title: "Communication voyageurs",
    text: "Nous répondons en votre nom, 7j/7, en français, anglais et wolof.",
  },
  {
    icon: KeyRound,
    title: "Check-in & check-out",
    text: "Accueil personnalisé sur place, remise des clés, état des lieux.",
  },
  {
    icon: Sparkles,
    title: "Ménage & linge premium",
    text: "Équipes formées, standards hôteliers, linge fourni de qualité.",
  },
  {
    icon: ShieldCheck,
    title: "Suivi & maintenance",
    text: "Contrôles réguliers, coordination des artisans, veille technique du bien.",
  },
  {
    icon: TrendingUp,
    title: "Optimisation du taux d'occupation",
    text: "Analyse continue de la performance et actions concrètes pour maximiser vos revenus.",
  },
  {
    icon: ClipboardCheck,
    title: "Reporting mensuel",
    text: "Un tableau de bord clair, transparent et professionnel, chaque mois.",
  },
];

const steps = [
  {
    n: "01",
    title: "Étude & découverte",
    text: "Nous visitons votre bien, comprenons vos attentes et estimons son potentiel de rendement.",
  },
  {
    n: "02",
    title: "Mise en valeur",
    text: "Photos professionnelles, création ou refonte de l'annonce, positionnement premium.",
  },
  {
    n: "03",
    title: "Mise en ligne & réservations",
    text: "Multi-diffusion sur Airbnb, Booking et sites partenaires. Gestion complète des demandes.",
  },
  {
    n: "04",
    title: "Séjour des voyageurs",
    text: "Check-in, assistance, ménage, maintenance : nous prenons tout en charge.",
  },
  {
    n: "05",
    title: "Reporting & revenus",
    text: "Vous recevez vos revenus locatifs et un reporting mensuel détaillé.",
  },
];

export default function OwnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Espace propriétaires"
        title="Vous avez un bien au Sénégal ? Nous le valorisons et nous le gérons de A à Z."
        description="Vous ne faites qu'attendre et recevoir vos revenus. Nous nous occupons du reste."
        image="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=2400&q=80"
      />

      {/* Promise band */}
      <section className="py-16 md:py-20 bg-sand-100">
        <div className="container-x grid gap-8 md:grid-cols-3">
          {[
            { title: "0 souci", text: "Nous gérons tout, en votre nom." },
            { title: "+38% de revenus", text: "En moyenne, sur nos biens gérés." },
            { title: "97% de satisfaction", text: "Voyageurs recommandant FABI." },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <div className="rounded-2xl bg-white p-8 shadow-soft">
                <p className="font-display text-4xl text-night-800">{c.title}</p>
                <p className="mt-2 text-sm text-night-800/70">{c.text}</p>
                <span className="mt-5 block h-px w-10 bg-gold-gradient" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services owners */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Notre accompagnement"
            title="Une gestion clé-en-main, orientée résultats."
            description="Nous unissons rigueur opérationnelle et exigence hôtelière pour révéler le plein potentiel de votre bien."
          />
          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className="group h-full rounded-2xl bg-white p-7 border border-night-800/10 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-premium">
                  <s.icon className="h-6 w-6 text-gold-dark" />
                  <h3 className="mt-5 font-display text-xl text-night-800">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-night-800/70 leading-relaxed">
                    {s.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 md:py-32 bg-night-800 text-ivory">
        <div className="container-x">
          <SectionHeader
            variant="light"
            eyebrow="Comment on travaille"
            title="Cinq étapes. Zéro friction."
            description="Un processus éprouvé, transparent, pensé pour vous libérer complètement."
          />
          <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="relative">
                  <p className="font-display text-5xl text-gold-light/70">
                    {s.n}
                  </p>
                  <h4 className="mt-4 font-display text-xl text-ivory">
                    {s.title}
                  </h4>
                  <p className="mt-2 text-sm text-ivory/70 leading-relaxed">
                    {s.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Form + CTA */}
      <section className="py-24 md:py-32 bg-ivory">
        <div className="container-x grid gap-16 lg:grid-cols-2 items-start">
          <div>
            <SectionHeader
              eyebrow="Passons à l'action"
              title="Confiez-nous votre appartement. Nous nous occupons du reste."
              description="Que vous ayez un studio, une villa ou un penthouse, notre équipe étudie votre bien avec attention et vous propose un plan de valorisation personnalisé."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.bookACallHref} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <Phone className="h-4 w-4" /> Réserver un appel
              </a>
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
            <div className="mt-12 rounded-2xl bg-sand-100 p-8">
              <p className="font-display italic text-2xl text-night-800 leading-snug">
                "Avec FABI, je ne m'occupe plus de rien. Chaque mois, je reçois
                mes revenus et un reporting clair. Une vraie tranquillité."
              </p>
              <p className="mt-4 text-xs uppercase tracking-widest text-night-800/60">
                Fatou N. — Propriétaire, Ngor
              </p>
            </div>
          </div>
          <div>
            <OwnerForm />
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import {
  Camera, BarChart3, Building2, Headset, Sparkles, ShieldCheck,
  MessageCircle, Phone, ClipboardCheck, TrendingUp, Users, KeyRound,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import OwnerForm from "@/components/OwnerForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Confier mon bien",
  description:
    "FABI gère votre appartement au Sénégal de A à Z : photos, annonces, tarification, réservations, check-in, ménage, reporting.",
};

const services = [
  { icon: Camera, title: "Mise en valeur du logement", text: "Photos professionnelles et refonte de vos annonces." },
  { icon: Building2, title: "Diffusion des annonces", text: "Airbnb, Booking et partenaires premium." },
  { icon: BarChart3, title: "Tarification dynamique", text: "Prix ajustés selon la demande et l'événementiel." },
  { icon: Users, title: "Gestion des réservations", text: "Sélection et validation des voyageurs." },
  { icon: Headset, title: "Communication voyageurs", text: "En votre nom, 7j/7, en français, anglais et wolof." },
  { icon: KeyRound, title: "Check-in & check-out", text: "Accueil sur place, remise des clés, état des lieux." },
  { icon: Sparkles, title: "Ménage & linge premium", text: "Standards hôteliers, linge fourni de qualité." },
  { icon: ShieldCheck, title: "Suivi & maintenance", text: "Contrôles réguliers, coordination des artisans." },
  { icon: TrendingUp, title: "Optimisation du rendement", text: "Analyse continue et actions concrètes." },
  { icon: ClipboardCheck, title: "Reporting mensuel", text: "Un tableau de bord clair, transparent, professionnel." },
];

const steps = [
  { n: "01", title: "Étude & découverte", text: "Nous visitons votre bien et estimons son potentiel." },
  { n: "02", title: "Mise en valeur", text: "Photos professionnelles, refonte de l'annonce." },
  { n: "03", title: "Mise en ligne", text: "Multi-diffusion. Gestion complète des demandes." },
  { n: "04", title: "Séjour des voyageurs", text: "Check-in, assistance, ménage, maintenance." },
  { n: "05", title: "Reporting & revenus", text: "Revenus locatifs et reporting mensuel détaillé." },
];

export default function OwnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Pour les propriétaires"
        title="Votre bien, notre engagement."
        description="Mise en valeur du logement, diffusion des annonces, gestion des réservations et accueil des voyageurs : nous suivons chaque étape."
      />

      <section className="py-8 md:py-12">
        <div className="container-x flex items-center justify-center gap-2 text-bronze">
          <span className="h-px w-8 bg-bronze" />
          <span className="bullet-row">
            <span>GESTION</span><span className="dot" /><span>VALORISATION</span><span className="dot" /><span>SUIVI</span>
          </span>
          <span className="h-px w-8 bg-bronze" />
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-x">
          <SectionHeader
            eyebrow="Notre accompagnement"
            title="Une gestion clé-en-main, orientée résultats."
            description="Nous unissons rigueur opérationnelle et exigence hôtelière pour révéler le plein potentiel de votre bien."
          />
          <div className="mt-14 mx-auto max-w-6xl card-bronze">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.05}>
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
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-cream-100/70 border-y border-bronze/15">
        <div className="container-x">
          <SectionHeader
            eyebrow="Comment on travaille"
            title="Cinq étapes. Zéro friction."
            description="Un processus éprouvé, transparent, pensé pour vous libérer complètement."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div>
                  <p className="font-display font-black text-5xl text-bronze/60">{s.n}</p>
                  <h4 className="mt-4 font-display font-bold text-lg uppercase text-ink-900">{s.title}</h4>
                  <p className="mt-2 text-sm text-ink-600 leading-relaxed">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-2 items-start">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-bronze" />
              <span className="text-[11px] font-medium uppercase tracking-[0.35em] text-bronze">Passons à l'action</span>
            </div>
            <h2 className="heading-lg mt-6">Confiez-nous votre appartement.</h2>
            <p className="subtitle mt-6">Vous ne faites qu'attendre et recevoir vos revenus. Nous nous occupons du reste.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={site.bookACallHref} target="_blank" rel="noopener noreferrer" className="btn-bronze">
                <Phone className="h-4 w-4" /> Réserver un appel
              </a>
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
            <div className="mt-12 rounded-2xl border border-bronze/25 bg-cream-50 p-8">
              <p className="font-serif italic text-xl text-ink-800 leading-snug">
                « Avec FABI, je ne m'occupe plus de rien. Chaque mois, mes revenus tombent et je reçois un reporting clair. Une vraie tranquillité. »
              </p>
              <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-bronze">
                Fatou N. <span className="dot" /> Propriétaire, Ngor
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

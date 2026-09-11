import Link from "next/link";
import {
  Sparkles,
  Award,
  ShieldCheck,
  Headset,
  KeyRound,
  Camera,
  BarChart3,
  Building2,
  MessageCircle,
  Phone,
  ArrowRight,
  Star,
} from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import ApartmentCard from "@/components/ApartmentCard";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import { apartments } from "@/lib/apartments";
import { site } from "@/lib/site";

const pillars = [
  {
    icon: Sparkles,
    title: "Adresses signature",
    text: "Chaque appartement est visité, sélectionné et validé par notre équipe. Une exigence unique : que l'on ait envie d'y séjourner.",
  },
  {
    icon: Headset,
    title: "Conciergerie 7j/7",
    text: "Une équipe locale, joignable en français, à votre écoute avant, pendant et après votre séjour.",
  },
  {
    icon: ShieldCheck,
    title: "Séjour sans souci",
    text: "Check-in personnalisé, appartements irréprochables et services sur-mesure : vous profitez, on s'occupe du reste.",
  },
  {
    icon: Award,
    title: "L'esprit sénégalais",
    text: "La teranga en héritage. Un accueil chaleureux, un service raffiné et l'authenticité en toile de fond.",
  },
];

const travellerServices = [
  { icon: KeyRound, title: "Check-in premium", text: "Accueil sur place, remise des clés et présentation des lieux." },
  { icon: Building2, title: "Transfert aéroport", text: "Chauffeur privé pour arriver l'esprit tranquille." },
  { icon: Sparkles, title: "Courses avant arrivée", text: "Frigo garni selon vos préférences pour votre premier soir." },
  { icon: Headset, title: "Assistance dédiée", text: "Un conseiller unique, disponible en français à tout moment." },
];

const ownerServices = [
  { icon: Camera, title: "Photos professionnelles", text: "Reportage photo signature pour révéler le potentiel de votre bien." },
  { icon: BarChart3, title: "Stratégie de prix dynamique", text: "Tarification optimisée en temps réel pour maximiser vos revenus." },
  { icon: Building2, title: "Optimisation des annonces", text: "Création et refonte de vos annonces Airbnb, Booking et directes." },
  { icon: Headset, title: "Gestion clé-en-main", text: "Réservations, communication, check-in / check-out, ménage, suivi." },
];

const stats = [
  { value: "97%", label: "Taux de satisfaction voyageurs" },
  { value: "+38%", label: "Revenus locatifs moyens gagnés" },
  { value: "24h", label: "Délai de mise en gestion" },
  { value: "7j/7", label: "Conciergerie disponible" },
];

export default function HomePage() {
  const featured = apartments.filter((a) => a.featured);
  return (
    <>
      <HeroSlider />

      {/* Intro / Stats */}
      <section className="relative -mt-16 md:-mt-24 z-20">
        <div className="container-x">
          <div className="rounded-3xl bg-ivory shadow-premium p-8 md:p-12">
            <div className="grid gap-10 md:grid-cols-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.1}>
                  <div>
                    <p className="font-display text-4xl md:text-5xl text-night-800">
                      {s.value}
                    </p>
                    <p className="mt-2 text-sm text-night-800/60">{s.label}</p>
                    <span className="mt-4 block h-px w-10 bg-gold-gradient" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nos appartements */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <SectionHeader
              eyebrow="Nos appartements"
              title="Des résidences pensées comme des refuges."
              description="Une sélection intime d'appartements haut de gamme au Sénégal, entre Dakar, la Corniche et la Petite Côte."
            />
            <Reveal delay={0.2}>
              <Link href="/apartments" className="btn-ghost">
                Voir tout le catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.1}>
                <ApartmentCard apartment={a} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi FABI — split with big image */}
      <section className="bg-sand-100">
        <div className="container-x py-24 md:py-32">
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <Reveal>
              <div className="relative">
                <div className="relative overflow-hidden rounded-3xl shadow-premium">
                  <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80"
                    alt="Intérieur premium FABI"
                    className="h-[560px] w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -right-4 md:-right-12 hidden md:block rounded-2xl bg-ivory p-6 shadow-premium w-72">
                  <div className="flex items-center gap-1 text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 font-display text-lg text-night-800 leading-snug">
                    "Un séjour d'une élégance rare. Tout était parfait."
                  </p>
                  <p className="mt-3 text-xs text-night-800/60 uppercase tracking-widest">
                    Camille & Julien — Paris
                  </p>
                </div>
              </div>
            </Reveal>
            <div>
              <SectionHeader
                eyebrow="Pourquoi choisir FABI"
                title="L'exigence d'un hôtel. La liberté d'un chez-soi."
                description="Nous portons la conviction qu'un séjour d'exception ne devrait laisser aucune place au hasard. Chaque détail, du choix des adresses à la qualité du linge, est pensé."
              />
              <div className="mt-10 grid sm:grid-cols-2 gap-8">
                {pillars.map((p, i) => (
                  <Reveal key={p.title} delay={0.1 * i}>
                    <div>
                      <p.icon className="h-6 w-6 text-gold-dark" />
                      <h4 className="mt-4 font-display text-xl text-night-800">
                        {p.title}
                      </h4>
                      <p className="mt-2 text-sm text-night-800/70 leading-relaxed">
                        {p.text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services voyageurs */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Services inclus"
            title="Un accompagnement sur-mesure, du premier contact au dernier au revoir."
            description="Nos conseillers imaginent votre séjour avec vous. Voici quelques prestations que nous orchestrons régulièrement."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {travellerServices.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-night-800/10 bg-ivory p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-premium">
                  <s.icon className="h-6 w-6 text-gold-dark transition-transform duration-500 group-hover:scale-110" />
                  <h4 className="mt-6 font-display text-xl text-night-800">
                    {s.title}
                  </h4>
                  <p className="mt-3 text-sm text-night-800/70 leading-relaxed">
                    {s.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <div className="mt-10 text-center">
              <Link href="/services" className="btn-ghost">
                Découvrir tous nos services voyageurs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section Propriétaires */}
      <section className="relative overflow-hidden bg-night-800 text-ivory">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2000&q=80"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-night-900/95 via-night-800/90 to-night-900/95" />
        </div>
        <div className="container-x relative py-24 md:py-32">
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <div>
              <SectionHeader
                variant="light"
                eyebrow="Espace propriétaires"
                title="Vous avez un bien au Sénégal ? Nous le valorisons et nous le gérons de A à Z."
                description="Vous ne faites qu'attendre et recevoir vos revenus. Nous nous occupons du reste : photos professionnelles, listings Airbnb & Booking optimisés, tarification, communication, check-in / check-out, ménage, maintenance, reporting."
              />
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/proprietaires" className="btn-gold">
                  Confier mon bien
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={site.bookACallHref} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
                  <Phone className="h-4 w-4" /> Réserver un appel
                </a>
                <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {ownerServices.map((s, i) => (
                <Reveal key={s.title} delay={0.08 * i}>
                  <div className="h-full rounded-2xl bg-ivory/5 border border-ivory/10 backdrop-blur p-6 hover:border-gold/40 transition-all">
                    <s.icon className="h-6 w-6 text-gold-light" />
                    <h4 className="mt-5 font-display text-lg text-ivory">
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
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32 bg-ivory">
        <div className="container-x">
          <SectionHeader
            align="center"
            eyebrow="Ils nous ont fait confiance"
            title="Des retours qui nous engagent, chaque jour."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                text: "FABI a transformé notre séjour à Dakar. L'appartement était sublime, l'équipe d'une disponibilité rare.",
                name: "Aïcha & Malik",
                role: "Voyageurs — Bruxelles",
              },
              {
                text: "En trois mois, mes revenus ont bondi. Photos, annonce, gestion : tout est irréprochable. Je recommande.",
                name: "Ousmane D.",
                role: "Propriétaire — Almadies",
              },
              {
                text: "Un service haut de gamme, à l'écoute, professionnel. FABI mérite pleinement sa réputation.",
                name: "Sophie L.",
                role: "Voyageuse — Lyon",
              },
            ].map((t, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <blockquote className="h-full rounded-2xl bg-white p-8 shadow-soft">
                  <div className="flex items-center gap-1 text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-5 font-display text-xl text-night-800 leading-snug">
                    "{t.text}"
                  </p>
                  <footer className="mt-6 text-xs uppercase tracking-widest text-night-800/50">
                    {t.name} — {t.role}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-32 bg-sand-100">
        <div className="container-x">
          <Reveal>
            <div className="rounded-3xl bg-night-800 text-ivory p-10 md:p-16 relative overflow-hidden">
              <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />
              <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-10">
                <div className="max-w-xl">
                  <span className="eyebrow-light">
                    <span className="divider-gold" /> Parlons-en
                  </span>
                  <h3 className="heading-md mt-4">
                    Un séjour à organiser ou un bien à confier ? Notre équipe est à votre écoute.
                  </h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-gold">
                    Nous contacter
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

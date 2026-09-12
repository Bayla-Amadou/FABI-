import Link from "next/link";
import {
  Home as HomeIcon,
  Briefcase,
  KeyRound,
  Sparkles,
  Car,
  Plane,
  Headset,
  Camera,
  BarChart3,
  Building2,
  MessageCircle,
  Phone,
  ArrowRight,
} from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import ApartmentCard from "@/components/ApartmentCard";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import { apartments } from "@/lib/apartments";
import { site } from "@/lib/site";

const values = ["PROXIMITÉ", "FIABILITÉ", "EXCELLENCE"];

const travellerServices = [
  { icon: KeyRound, title: "Location d'appartements", text: "Une sélection d'adresses signature, visitées et validées par notre équipe." },
  { icon: Plane, title: "Transfert aéroport", text: "Accueil personnalisé à Blaise Diagne, véhicule climatisé, chauffeur discret." },
  { icon: Car, title: "Chauffeur privé", text: "À la demi-journée, à la journée ou pour tout votre séjour à Dakar." },
  { icon: Sparkles, title: "Services de conciergerie", text: "Chef à domicile, courses avant arrivée, excursions, événements privés." },
];

const ownerServices = [
  { icon: Camera, title: "Mise en valeur du logement", text: "Photos professionnelles et refonte de vos annonces Airbnb & Booking." },
  { icon: Building2, title: "Diffusion des annonces", text: "Multi-diffusion sur toutes les plateformes premium." },
  { icon: BarChart3, title: "Gestion des réservations", text: "Sélection des voyageurs, tarification dynamique, communication 7j/7." },
  { icon: KeyRound, title: "Accueil des voyageurs", text: "Check-in personnalisé, ménage hôtelier, maintenance et suivi." },
];

export default function HomePage() {
  const featured = apartments.filter((a) => a.featured);
  return (
    <>
      <HeroSlider />

      {/* ---- SECTION : FABI EN QUELQUES MOTS ---- */}
      <section className="relative py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Qui sommes-nous"
            title="FABI en quelques mots."
          />
          <Reveal delay={0.15}>
            <div className="mt-14 mx-auto max-w-3xl card-bronze text-center">
              <div className="icon-circle-lg">
                <HomeIcon className="h-8 w-8" strokeWidth={1.4} />
              </div>
              <h3 className="mt-8 font-display font-bold text-2xl md:text-3xl text-ink-900">
                Une conciergerie basée à Dakar.
              </h3>
              <p className="mt-6 font-serif italic text-xl md:text-2xl text-ink-700 leading-snug">
                Nous accompagnons les voyageurs dans la recherche de leur séjour
                et les propriétaires dans la gestion et la valorisation de leurs biens.
              </p>
              <div className="mt-8 flex items-center justify-center gap-2">
                <span className="h-px w-8 bg-bronze" />
                <div className="bullet-row">
                  {values.map((v, i) => (
                    <span key={v} className="inline-flex items-center">
                      {i > 0 && <span className="dot" />}
                      <span>{v}</span>
                    </span>
                  ))}
                </div>
                <span className="h-px w-8 bg-bronze" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- SECTION : NOS APPARTEMENTS ---- */}
      <section className="relative py-20 md:py-28">
        <div className="container-x">
          <SectionHeader
            eyebrow="Nos adresses"
            title="Des appartements pensés comme des refuges."
            description="Une sélection intime, entre Dakar, la Corniche et la Petite Côte."
          />
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.1}>
                <ApartmentCard apartment={a} index={i} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <div className="mt-14 text-center">
              <Link href="/apartments" className="btn-outline">
                Voir tout le catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- SECTION : POUR LES VOYAGEURS ---- */}
      <section className="relative py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Pour les voyageurs"
            title="Votre séjour, pensé dans les détails."
            description="Location d'appartements, transfert aéroport, chauffeur privé et services de conciergerie : tout est organisé pour faciliter votre séjour à Dakar."
          />
          <div className="mt-14 mx-auto max-w-5xl card-bronze">
            <div className="icon-circle-lg">
              <Briefcase className="h-8 w-8" strokeWidth={1.4} />
            </div>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {travellerServices.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.08}>
                  <div className="flex gap-5">
                    <div className="shrink-0 grid h-12 w-12 place-items-center rounded-full bg-cream-200/70 text-bronze">
                      <s.icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-xl text-ink-900">{s.title}</h4>
                      <p className="mt-2 text-sm text-ink-600 leading-relaxed">{s.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="mt-8 flex items-center justify-center gap-2 text-bronze">
            <span className="h-px w-8 bg-bronze" />
            <span className="bullet-row">
              <span>LOCATIONS</span><span className="dot" /><span>TRANSFERTS</span><span className="dot" /><span>CHAUFFEUR</span>
            </span>
            <span className="h-px w-8 bg-bronze" />
          </div>
          <div className="mt-10 text-center">
            <Link href="/services" className="btn-bronze">
              Découvrir nos services
            </Link>
          </div>
        </div>
      </section>

      {/* ---- SECTION : POUR LES PROPRIÉTAIRES ---- */}
      <section className="relative py-24 md:py-32 bg-cream-100/70 border-y border-bronze/15">
        <div className="container-x">
          <SectionHeader
            eyebrow="Pour les propriétaires"
            title="Votre bien, notre engagement."
            description="Mise en valeur du logement, diffusion des annonces, gestion des réservations et accueil des voyageurs : nous suivons chaque étape."
          />
          <div className="mt-14 mx-auto max-w-5xl card-bronze">
            <div className="icon-circle-lg">
              <KeyIcon />
            </div>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {ownerServices.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.08}>
                  <div className="flex gap-5">
                    <div className="shrink-0 grid h-12 w-12 place-items-center rounded-full bg-cream-200/70 text-bronze">
                      <s.icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-xl text-ink-900">{s.title}</h4>
                      <p className="mt-2 text-sm text-ink-600 leading-relaxed">{s.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="mt-8 flex items-center justify-center gap-2 text-bronze">
            <span className="h-px w-8 bg-bronze" />
            <span className="bullet-row">
              <span>GESTION</span><span className="dot" /><span>VALORISATION</span><span className="dot" /><span>SUIVI</span>
            </span>
            <span className="h-px w-8 bg-bronze" />
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/proprietaires" className="btn-bronze">
              Confier mon bien
            </Link>
            <a href={site.bookACallHref} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <Phone className="h-4 w-4" /> Réserver un appel
            </a>
          </div>
        </div>
      </section>

      {/* ---- SECTION : NOTRE PROMESSE ---- */}
      <section className="relative py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Notre promesse"
            title="Une expérience soignée, fiable et entièrement personnalisée."
          />
          <Reveal delay={0.2}>
            <div className="mt-14 mx-auto max-w-2xl text-center">
              <p className="font-serif italic text-2xl md:text-3xl text-ink-700 leading-snug">
                Voyageur ou propriétaire ? Parlons de votre besoin.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-bronze">
                  <MessageCircle className="h-4 w-4" /> Contactez-nous
                </a>
                <Link href="/contact" className="btn-outline">
                  Formulaire de contact
                </Link>
              </div>
              <div className="mt-10 flex items-center justify-center gap-2 text-bronze">
                <span className="h-px w-8 bg-bronze" />
                <span className="text-[11px] font-medium uppercase tracking-[0.35em]">FABI Conciergerie <span className="dot" /> Dakar</span>
                <span className="h-px w-8 bg-bronze" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function KeyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" stroke="currentColor" strokeWidth="1.4">
      <path d="M3 12l3-3h9v3M3 12v6h6v-3h3v-3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="18" cy="9" r="3" />
    </svg>
  );
}

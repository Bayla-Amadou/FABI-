import type { Metadata } from "next";
import { Mail, Phone, MapPin, MessageCircle, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez FABI Conciergerie — équipe francophone disponible 7 jours sur 7 pour vos séjours et pour la gestion de votre bien.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Parlons de votre projet."
        description="Séjour, réservation, gestion d'un bien : notre équipe vous répond en français, avec attention et rapidité."
        image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-8">
            <Reveal>
              <div className="rounded-2xl bg-white p-8 shadow-soft">
                <MapPin className="h-6 w-6 text-gold-dark" />
                <h3 className="mt-4 font-display text-xl">Bureau</h3>
                <p className="mt-2 text-sm text-night-800/70">{site.address}</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-2xl bg-white p-8 shadow-soft">
                <Phone className="h-6 w-6 text-gold-dark" />
                <h3 className="mt-4 font-display text-xl">Téléphone</h3>
                <a href={site.phoneHref} className="mt-2 block text-sm text-night-800/70 hover:text-night-800">
                  {site.phone}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="rounded-2xl bg-white p-8 shadow-soft">
                <Mail className="h-6 w-6 text-gold-dark" />
                <h3 className="mt-4 font-display text-xl">Email</h3>
                <a href={site.emailHref} className="mt-2 block text-sm text-night-800/70 hover:text-night-800">
                  {site.email}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="rounded-2xl bg-night-800 text-ivory p-8">
                <Clock className="h-6 w-6 text-gold-light" />
                <h3 className="mt-4 font-display text-xl">Disponibilité</h3>
                <p className="mt-2 text-sm text-ivory/75">
                  Conciergerie 7 jours sur 7 — 8h à 22h.
                </p>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold mt-6 w-full"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-3">
            <Reveal>
              <form className="rounded-2xl bg-white p-8 md:p-10 shadow-premium">
                <h2 className="heading-md">Écrivez-nous.</h2>
                <p className="mt-2 text-sm text-night-800/60">
                  Nous vous répondons sous 24h.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-night-800/70">
                      Prénom
                    </label>
                    <input required className="field mt-1.5" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-night-800/70">
                      Nom
                    </label>
                    <input required className="field mt-1.5" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-night-800/70">
                      Email
                    </label>
                    <input type="email" required className="field mt-1.5" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-night-800/70">
                      Téléphone
                    </label>
                    <input required className="field mt-1.5" placeholder="+221 …" />
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs font-medium text-night-800/70">
                      Je souhaite
                    </label>
                    <select className="field mt-1.5">
                      <option>Réserver un appartement</option>
                      <option>Confier mon bien</option>
                      <option>Réserver un appel</option>
                      <option>Autre demande</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs font-medium text-night-800/70">
                      Votre message
                    </label>
                    <textarea rows={5} className="field mt-1.5 resize-none" />
                  </div>
                </div>
                <button type="submit" className="btn-primary mt-6 w-full">
                  Envoyer mon message
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

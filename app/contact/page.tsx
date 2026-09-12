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
        eyebrow="Notre promesse"
        title="Parlons de votre besoin."
        description="Voyageur ou propriétaire ? Notre équipe vous répond en français, avec attention et rapidité."
      />

      <section className="py-16 md:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-6">
            {[
              { icon: MapPin, title: "Bureau", value: site.address, href: null },
              { icon: Phone, title: "Téléphone", value: site.phone, href: site.phoneHref },
              { icon: Mail, title: "Email", value: site.email, href: site.emailHref },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <div className="rounded-2xl border border-bronze/25 bg-cream-50 p-7">
                  <item.icon className="h-5 w-5 text-bronze" strokeWidth={1.5} />
                  <h3 className="mt-4 font-display font-bold text-lg uppercase text-ink-900">{item.title}</h3>
                  {item.href ? (
                    <a href={item.href} className="mt-2 block text-sm text-ink-700 hover:text-bronze">
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-2 text-sm text-ink-700">{item.value}</p>
                  )}
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <div className="rounded-2xl bg-ink-900 text-cream p-7">
                <Clock className="h-5 w-5 text-bronze-light" strokeWidth={1.5} />
                <h3 className="mt-4 font-display font-bold text-lg uppercase">Disponibilité</h3>
                <p className="mt-2 text-sm text-cream/75">Conciergerie 7 jours sur 7 — 8h à 22h.</p>
                <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-bronze mt-6 w-full">
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-3">
            <Reveal>
              <form className="card-bronze">
                <h2 className="heading-md">Écrivez-nous.</h2>
                <p className="mt-3 font-serif italic text-lg text-ink-600">Nous vous répondons sous 24h.</p>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  {[
                    ["Prénom", "text"],
                    ["Nom", "text"],
                    ["Email", "email"],
                    ["Téléphone", "tel"],
                  ].map(([label, type]) => (
                    <div key={label}>
                      <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">{label}</label>
                      <input type={type} required className="field mt-1.5" />
                    </div>
                  ))}
                  <div className="col-span-2">
                    <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Je souhaite</label>
                    <select className="field mt-1.5">
                      <option>Réserver un appartement</option>
                      <option>Confier mon bien</option>
                      <option>Réserver un appel</option>
                      <option>Autre demande</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Votre message</label>
                    <textarea rows={5} className="field mt-1.5 resize-none" />
                  </div>
                </div>
                <button type="submit" className="btn-bronze mt-6 w-full">Envoyer mon message</button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

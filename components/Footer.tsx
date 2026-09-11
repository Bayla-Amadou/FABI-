import Link from "next/link";
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import Logo from "./Logo";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night-800 text-ivory">
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
        <div className="absolute -top-1/2 -left-1/3 h-[600px] w-[600px] rounded-full bg-gold blur-3xl" />
      </div>
      <div className="container-x relative py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2 max-w-md">
            <Logo variant="light" />
            <p className="mt-6 text-ivory/70 leading-relaxed">
              FABI Conciergerie sélectionne, gère et sublime des appartements
              d'exception au Sénégal. Pour les voyageurs qui exigent le meilleur.
              Pour les propriétaires qui veulent le meilleur rendement.
            </p>
            <div className="mt-8 flex gap-3">
              <a
                href={site.socials.instagram}
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 hover:bg-gold hover:text-night-900 transition-all"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={site.socials.facebook}
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 hover:bg-gold hover:text-night-900 transition-all"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={site.socials.linkedin}
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 hover:bg-gold hover:text-night-900 transition-all"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-gold-light">
              Navigation
            </h4>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="text-sm text-ivory/80 hover:text-ivory transition-colors"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-gold-light">
              Contact
            </h4>
            <ul className="mt-5 space-y-4 text-sm text-ivory/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-gold-light" />
                {site.address}
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-gold-light" />
                <a href={site.phoneHref} className="hover:text-ivory">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 mt-0.5 text-gold-light" />
                <a href={site.emailHref} className="hover:text-ivory">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-ivory/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-ivory/50">
          <p>© {new Date().getFullYear()} FABI Conciergerie. Tous droits réservés.</p>
          <p className="font-display italic text-gold-light">
            Séjours d'exception au Sénégal.
          </p>
        </div>
      </div>
    </footer>
  );
}

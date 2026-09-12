import Link from "next/link";
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import Logo from "./Logo";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-900 text-cream-100">
      <div className="container-x relative py-20 md:py-24">
        <div className="grid gap-14 lg:grid-cols-4">
          <div className="lg:col-span-2 max-w-md">
            <Logo variant="light" />
            <p className="mt-8 text-sm text-cream-100/75 leading-relaxed font-serif italic text-lg">
              L'art de vous accompagner. À Dakar et partout au Sénégal, une
              conciergerie pensée pour les voyageurs exigeants et les
              propriétaires ambitieux.
            </p>
            <div className="mt-3 bullet-row text-bronze-light">
              <span>PROXIMITÉ</span><span className="dot" /><span>FIABILITÉ</span><span className="dot" /><span>EXCELLENCE</span>
            </div>
            <div className="mt-10 flex gap-3">
              {[
                { href: site.socials.instagram, Icon: Instagram, label: "Instagram" },
                { href: site.socials.facebook, Icon: Facebook, label: "Facebook" },
                { href: site.socials.linkedin, Icon: Linkedin, label: "LinkedIn" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 hover:bg-bronze hover:border-bronze hover:text-cream-50 transition-all"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.3em] text-bronze-light">
              Navigation
            </h4>
            <ul className="mt-6 space-y-4">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="text-sm text-cream-100/80 hover:text-cream-50 transition-colors"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.3em] text-bronze-light">
              Contact
            </h4>
            <ul className="mt-6 space-y-4 text-sm text-cream-100/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-bronze-light" />
                {site.address}
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-bronze-light" />
                <a href={site.phoneHref} className="hover:text-cream-50">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 mt-0.5 text-bronze-light" />
                <a href={site.emailHref} className="hover:text-cream-50">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.25em] text-cream-100/45">
          <p>© {new Date().getFullYear()} FABI Conciergerie · Dakar</p>
          <p className="font-serif italic normal-case tracking-normal text-bronze-light text-base">
            L'art de vous accompagner.
          </p>
        </div>
      </div>
    </footer>
  );
}

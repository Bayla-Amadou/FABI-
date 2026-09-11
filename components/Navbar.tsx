"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import Logo from "./Logo";
import { nav, site } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ivory/85 backdrop-blur-lg shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between py-4 md:py-5">
        <Logo variant={scrolled ? "dark" : "dark"} />
        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-night-800/80 hover:text-night-800 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={site.phoneHref}
            className="flex items-center gap-2 text-sm text-night-800/80 hover:text-night-800 transition-colors"
          >
            <Phone className="h-4 w-4" />
            {site.phone}
          </a>
          <Link href="/apartments" className="btn-gold text-xs">
            Réserver
          </Link>
        </div>
        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-night-800/15 text-night-800"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-night-800/10 bg-ivory/95 backdrop-blur-lg">
          <div className="container-x flex flex-col gap-4 py-6">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-night-800"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 pt-4 border-t border-night-800/10">
              <a href={site.phoneHref} className="flex items-center gap-2 text-sm text-night-800/80">
                <Phone className="h-4 w-4" /> {site.phone}
              </a>
              <Link href="/apartments" onClick={() => setOpen(false)} className="btn-gold w-full">
                Réserver
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

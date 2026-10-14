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
          ? "bg-white/85 backdrop-blur-xl border-b border-ink-100"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 md:px-8 flex items-center justify-between py-3 md:py-4 gap-8">
        <Logo variant="dark" className="shrink-0 -ml-2" />
        <nav className="hidden lg:flex items-center gap-9 flex-1 justify-center">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[11px] font-medium uppercase tracking-[0.28em] text-ink-700 hover:text-bronze transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={site.phoneHref}
            className="hidden xl:flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-ink-700 hover:text-bronze"
          >
            <Phone className="h-3.5 w-3.5" />
            {site.phone}
          </a>
          <Link href="/apartments" className="btn-bronze !py-2.5 !px-6">
            Réserver
          </Link>
        </div>
        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 text-ink-800"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-ink-100 bg-white/95 backdrop-blur-xl">
          <div className="container-x flex flex-col gap-5 py-8">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-xs font-medium uppercase tracking-[0.3em] text-ink-800"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 pt-5 border-t border-ink-100">
              <a href={site.phoneHref} className="flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-ink-700">
                <Phone className="h-3.5 w-3.5" /> {site.phone}
              </a>
              <Link href="/apartments" onClick={() => setOpen(false)} className="btn-bronze w-full">
                Réserver
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

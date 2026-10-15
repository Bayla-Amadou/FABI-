import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  BedDouble,
  Bath,
  Users,
  Ruler,
  MapPin,
  MessageCircle,
  Check,
  ArrowLeft,
} from "lucide-react";
import Gallery from "@/components/Gallery";
import BookingSidebar from "@/components/BookingSidebar";
import Reveal from "@/components/Reveal";
import ApartmentCard from "@/components/ApartmentCard";
import { apartments, findApartment, formatXOF } from "@/lib/apartments";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return apartments.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const apt = findApartment(params.slug);
  if (!apt) return { title: "Appartement introuvable" };
  return {
    title: `${apt.name} — ${apt.neighborhood}, ${apt.city}`,
    description: apt.tagline,
  };
}

export default function ApartmentDetail({
  params,
}: {
  params: { slug: string };
}) {
  const apt = findApartment(params.slug);
  if (!apt) notFound();

  const similar = apartments.filter((a) => a.slug !== apt.slug).slice(0, 3);
  const wa = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=Bonjour%20FABI%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20${encodeURIComponent(apt.name)}.`;

  return (
    <>
      <div className="pt-32 md:pt-36">
        <div className="container-x">
          <Link href="/apartments" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-ink-600 hover:text-bronze">
            <ArrowLeft className="h-4 w-4" /> Retour au catalogue
          </Link>
          <div className="mt-6 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-bronze" />
                <span className="text-[11px] font-medium uppercase tracking-[0.35em] text-bronze">
                  {apt.neighborhood} <span className="dot" /> {apt.city}
                </span>
              </div>
              <h1 className="heading-lg mt-5">{apt.name}</h1>
              <p className="subtitle mt-4 max-w-2xl">{apt.tagline}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-[0.28em] text-ink-500">
                À partir de
              </p>
              <p className="font-display font-black text-3xl md:text-4xl text-ink-900 mt-1">
                {formatXOF(apt.price)}
                <span className="ml-1 text-sm font-sans uppercase tracking-widest text-ink-500">/ nuit</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="pt-10 pb-6">
        <div className="container-x">
          <Gallery images={apt.images} name={apt.name} />
        </div>
      </section>

      <section className="py-16">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-14">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: BedDouble, label: "Chambres", value: apt.bedrooms },
                { icon: Bath, label: "Salles de bain", value: apt.bathrooms },
                { icon: Users, label: "Capacité", value: `${apt.capacity} pers.` },
                { icon: Ruler, label: "Surface", value: `${apt.surface} m²` },
              ].map((f) => (
                <div key={f.label} className="rounded-2xl border border-bronze/25 bg-white p-5">
                  <f.icon className="h-5 w-5 text-bronze" strokeWidth={1.5} />
                  <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-ink-500">
                    {f.label}
                  </p>
                  <p className="mt-1 font-display font-black text-xl text-ink-900">
                    {f.value}
                  </p>
                </div>
              ))}
            </div>

            <Reveal>
              <div>
                <h2 className="heading-md">Description</h2>
                <div className="mt-6 space-y-5 text-ink-700 leading-relaxed">
                  {apt.description.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div>
                <h2 className="heading-md">Équipements</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {apt.amenities.map((a) => (
                    <li
                      key={a}
                      className="flex items-center gap-3 rounded-xl border border-bronze/20 bg-white px-4 py-3 text-sm text-ink-700"
                    >
                      <Check className="h-4 w-4 text-bronze" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {apt.residenceAmenities && apt.residenceAmenities.length > 0 && (
              <Reveal>
                <div>
                  <h2 className="heading-md">La résidence</h2>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {apt.residenceAmenities.map((a) => (
                      <li
                        key={a}
                        className="flex items-center gap-3 rounded-xl border border-bronze/20 bg-paper-100 px-4 py-3 text-sm text-ink-700"
                      >
                        <Check className="h-4 w-4 text-bronze" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            <Reveal>
              <div>
                <h2 className="heading-md">Localisation</h2>
                <div className="mt-6 rounded-2xl overflow-hidden border border-bronze/20 bg-white">
                  <div className="relative h-64 bg-paper-100 grid place-items-center">
                    <div className="text-center">
                      <MapPin className="mx-auto h-8 w-8 text-bronze" strokeWidth={1.5} />
                      <p className="mt-3 font-display font-black text-2xl text-ink-900 uppercase">
                        {apt.location.label}
                      </p>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-ink-700 leading-relaxed">
                      {apt.location.description}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="space-y-4">
            <BookingSidebar apartment={apt} />
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="btn w-full bg-emerald-600 text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Discuter sur WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-bronze/15 bg-paper-100/60">
        <div className="container-x">
          <h2 className="heading-md text-center">Autres adresses signature</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {similar.map((a, i) => (
              <ApartmentCard key={a.slug} apartment={a} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

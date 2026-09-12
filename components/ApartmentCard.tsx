import Link from "next/link";
import { BedDouble, Bath, Users, ArrowUpRight } from "lucide-react";
import { Apartment, formatXOF } from "@/lib/apartments";

export default function ApartmentCard({
  apartment,
  index = 0,
}: {
  apartment: Apartment;
  index?: number;
}) {
  return (
    <Link
      href={`/apartments/${apartment.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-[28px] border border-bronze/25 bg-cream-50 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-premium"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={apartment.images[0]}
          alt={apartment.name}
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
          loading={index < 3 ? "eager" : "lazy"}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-900/70 via-ink-900/10 to-transparent" />
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center rounded-full bg-cream-50/95 backdrop-blur px-3 py-1 text-[10px] font-medium uppercase tracking-[0.28em] text-bronze-dark">
            {apartment.neighborhood}
          </span>
        </div>
        <div className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream-50/95 text-ink-800 opacity-0 -translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
          <ArrowUpRight className="h-4 w-4" />
        </div>
        <div className="absolute bottom-5 left-5 right-5 text-cream">
          <p className="text-[10px] uppercase tracking-[0.3em] text-cream/85">
            {apartment.city}, Sénégal
          </p>
          <h3 className="mt-1 font-display font-black text-2xl uppercase">{apartment.name}</h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-between p-7 md:p-8">
        <p className="font-serif italic text-lg text-ink-700 leading-snug line-clamp-2">
          {apartment.tagline}
        </p>
        <div className="mt-6 flex items-center gap-5 text-[11px] uppercase tracking-[0.22em] text-ink-600">
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 text-bronze" />
            {apartment.bedrooms} ch.
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bath className="h-4 w-4 text-bronze" />
            {apartment.bathrooms} sdb.
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-4 w-4 text-bronze" />
            {apartment.capacity} pers.
          </span>
        </div>
        <div className="mt-6 flex items-end justify-between border-t border-bronze/20 pt-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-ink-500">
              À partir de
            </p>
            <p className="font-display font-black text-2xl text-ink-900 mt-1">
              {formatXOF(apartment.price)}
              <span className="ml-1 text-xs font-sans uppercase tracking-widest text-ink-500">/ nuit</span>
            </p>
          </div>
          <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-bronze opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            Voir la fiche →
          </span>
        </div>
      </div>
    </Link>
  );
}

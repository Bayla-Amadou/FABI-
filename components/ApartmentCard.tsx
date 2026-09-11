import Link from "next/link";
import { BedDouble, Bath, Users, MapPin, ArrowUpRight } from "lucide-react";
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
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-soft transition-all duration-500 hover:shadow-premium"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={apartment.images[0]}
          alt={apartment.name}
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
          loading={index < 3 ? "eager" : "lazy"}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night-900/85 via-night-900/20 to-transparent" />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="rounded-full bg-ivory/95 backdrop-blur px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-night-800">
            {apartment.neighborhood}
          </span>
        </div>
        <div className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory/95 text-night-800 opacity-0 -translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
          <ArrowUpRight className="h-4 w-4" />
        </div>
        <div className="absolute bottom-4 left-4 right-4 text-ivory">
          <p className="flex items-center gap-1.5 text-xs opacity-90">
            <MapPin className="h-3.5 w-3.5" />
            {apartment.city}, Sénégal
          </p>
          <h3 className="mt-1 font-display text-2xl">{apartment.name}</h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-between p-6">
        <p className="text-sm text-night-800/70 leading-relaxed line-clamp-2">
          {apartment.tagline}
        </p>
        <div className="mt-5 flex items-center gap-4 text-xs text-night-800/70">
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 text-gold-dark" />
            {apartment.bedrooms} ch.
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bath className="h-4 w-4 text-gold-dark" />
            {apartment.bathrooms} sdb.
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-4 w-4 text-gold-dark" />
            {apartment.capacity} pers.
          </span>
        </div>
        <div className="mt-5 flex items-end justify-between border-t border-night-800/10 pt-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-night-800/50">
              À partir de
            </p>
            <p className="font-display text-2xl text-night-800">
              {formatXOF(apartment.price)}
              <span className="ml-1 text-sm text-night-800/60">/ nuit</span>
            </p>
          </div>
          <span className="text-xs font-medium text-gold-dark opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            Voir la fiche →
          </span>
        </div>
      </div>
    </Link>
  );
}

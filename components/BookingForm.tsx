"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { Apartment, formatXOF } from "@/lib/apartments";

export default function BookingForm({ apartment }: { apartment?: Apartment }) {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="card-bronze text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h3 className="mt-4 font-display font-bold text-2xl text-ink-900 uppercase">
          Demande envoyée
        </h3>
        <p className="mt-3 text-sm text-ink-700 font-serif italic text-lg">
          Un conseiller FABI vous recontacte personnellement dans les 24 heures pour finaliser votre séjour.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card-bronze"
    >
      {apartment && (
        <div className="mb-6 pb-6 border-b border-bronze/20">
          <p className="text-[10px] uppercase tracking-[0.28em] text-ink-500">
            À partir de
          </p>
          <p className="mt-1 font-display font-black text-3xl text-ink-900">
            {formatXOF(apartment.price)}
            <span className="ml-1 text-sm font-sans uppercase tracking-widest text-ink-500">/ nuit</span>
          </p>
        </div>
      )}
      <h3 className="font-display font-bold text-2xl uppercase text-ink-900">
        Demande de réservation
      </h3>
      <p className="mt-2 text-sm text-ink-500 font-serif italic">
        Un conseiller vous répond sous 24h.
      </p>
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">
            Arrivée
          </label>
          <input type="date" required className="field mt-1.5" />
        </div>
        <div>
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">
            Départ
          </label>
          <input type="date" required className="field mt-1.5" />
        </div>
        <div className="col-span-2">
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">
            Voyageurs
          </label>
          <select className="field mt-1.5" defaultValue="2">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>
                {n} voyageur{n > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>
        <div className="col-span-2">
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">
            Nom complet
          </label>
          <input required className="field mt-1.5" placeholder="Prénom et nom" />
        </div>
        <div className="col-span-2 md:col-span-1">
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">
            Email
          </label>
          <input type="email" required className="field mt-1.5" placeholder="vous@email.com" />
        </div>
        <div className="col-span-2 md:col-span-1">
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">
            Téléphone
          </label>
          <input required className="field mt-1.5" placeholder="+221 …" />
        </div>
        <div className="col-span-2">
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">
            Message (optionnel)
          </label>
          <textarea
            rows={3}
            className="field mt-1.5 resize-none"
            placeholder="Préférences, occasions spéciales, transferts, services souhaités…"
          />
        </div>
      </div>
      <button type="submit" className="btn-bronze mt-6 w-full">
        Envoyer ma demande
        <Send className="h-4 w-4" />
      </button>
      <p className="mt-3 text-center text-[10px] uppercase tracking-[0.25em] text-ink-500">
        Aucun paiement à cette étape
      </p>
    </form>
  );
}

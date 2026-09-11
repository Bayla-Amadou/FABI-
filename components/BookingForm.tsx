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
      <div className="rounded-2xl bg-white p-8 shadow-soft text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        <h3 className="mt-4 font-display text-2xl text-night-800">
          Demande envoyée
        </h3>
        <p className="mt-3 text-sm text-night-800/70">
          Merci pour votre confiance. Un conseiller FABI vous recontacte
          personnellement dans les 24 heures pour finaliser votre séjour.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-6 md:p-8 shadow-soft"
    >
      {apartment && (
        <div className="mb-6 pb-6 border-b border-night-800/10">
          <p className="text-[10px] uppercase tracking-[0.25em] text-night-800/50">
            À partir de
          </p>
          <p className="mt-1 font-display text-3xl text-night-800">
            {formatXOF(apartment.price)}
            <span className="ml-1 text-base text-night-800/60">/ nuit</span>
          </p>
        </div>
      )}
      <h3 className="font-display text-2xl text-night-800">
        Demande de réservation
      </h3>
      <p className="mt-1 text-sm text-night-800/60">
        Un conseiller vous répond sous 24h.
      </p>
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-medium text-night-800/70">
            Arrivée
          </label>
          <input type="date" required className="field mt-1.5" />
        </div>
        <div>
          <label className="text-xs font-medium text-night-800/70">
            Départ
          </label>
          <input type="date" required className="field mt-1.5" />
        </div>
        <div className="col-span-2">
          <label className="text-xs font-medium text-night-800/70">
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
          <label className="text-xs font-medium text-night-800/70">
            Nom complet
          </label>
          <input required className="field mt-1.5" placeholder="Prénom et nom" />
        </div>
        <div className="col-span-2 md:col-span-1">
          <label className="text-xs font-medium text-night-800/70">
            Email
          </label>
          <input type="email" required className="field mt-1.5" placeholder="vous@email.com" />
        </div>
        <div className="col-span-2 md:col-span-1">
          <label className="text-xs font-medium text-night-800/70">
            Téléphone
          </label>
          <input required className="field mt-1.5" placeholder="+221 …" />
        </div>
        <div className="col-span-2">
          <label className="text-xs font-medium text-night-800/70">
            Message (optionnel)
          </label>
          <textarea
            rows={3}
            className="field mt-1.5 resize-none"
            placeholder="Vos préférences, occasions spéciales, transferts, services souhaités…"
          />
        </div>
      </div>
      <button type="submit" className="btn-gold mt-6 w-full">
        Envoyer ma demande
        <Send className="h-4 w-4" />
      </button>
      <p className="mt-3 text-center text-[11px] text-night-800/50">
        Aucun paiement ne vous est demandé à cette étape.
      </p>
    </form>
  );
}

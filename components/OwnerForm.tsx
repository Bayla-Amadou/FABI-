"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function OwnerForm() {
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
          Merci pour votre confiance
        </h3>
        <p className="mt-3 text-sm text-night-800/70">
          Notre équipe étudie votre bien avec attention et vous propose un
          rendez-vous téléphonique dans les 24 heures ouvrées.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-6 md:p-8 shadow-premium"
    >
      <h3 className="font-display text-2xl text-night-800">
        Confiez-nous votre bien
      </h3>
      <p className="mt-1 text-sm text-night-800/60">
        Étude gratuite et sans engagement.
      </p>
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-medium text-night-800/70">Prénom</label>
          <input required className="field mt-1.5" />
        </div>
        <div>
          <label className="text-xs font-medium text-night-800/70">Nom</label>
          <input required className="field mt-1.5" />
        </div>
        <div>
          <label className="text-xs font-medium text-night-800/70">
            Téléphone
          </label>
          <input required className="field mt-1.5" placeholder="+221 …" />
        </div>
        <div>
          <label className="text-xs font-medium text-night-800/70">Email</label>
          <input type="email" required className="field mt-1.5" placeholder="vous@email.com" />
        </div>
        <div className="col-span-2">
          <label className="text-xs font-medium text-night-800/70">
            Localisation du bien
          </label>
          <input
            required
            className="field mt-1.5"
            placeholder="Ex : Almadies, Ngor, Saly, Ngaparou…"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-night-800/70">
            Type de bien
          </label>
          <select className="field mt-1.5" defaultValue="Appartement">
            <option>Appartement</option>
            <option>Villa</option>
            <option>Studio</option>
            <option>Duplex / Penthouse</option>
            <option>Autre</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-medium text-night-800/70">
            Nombre de chambres
          </label>
          <select className="field mt-1.5" defaultValue="2">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} chambre{n > 1 ? "s" : ""}
              </option>
            ))}
            <option value="7">7+ chambres</option>
          </select>
        </div>
        <div className="col-span-2">
          <label className="text-xs font-medium text-night-800/70">
            Message
          </label>
          <textarea
            rows={4}
            className="field mt-1.5 resize-none"
            placeholder="Parlez-nous de votre bien, de vos objectifs et de vos disponibilités."
          />
        </div>
      </div>
      <button type="submit" className="btn-primary mt-6 w-full">
        Envoyer ma demande
        <Send className="h-4 w-4" />
      </button>
      <p className="mt-3 text-center text-[11px] text-night-800/50">
        Vos informations restent strictement confidentielles.
      </p>
    </form>
  );
}

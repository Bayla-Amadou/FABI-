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
      <div className="card-bronze text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h3 className="mt-4 font-display font-bold text-2xl text-ink-900 uppercase">
          Merci pour votre confiance
        </h3>
        <p className="mt-3 font-serif italic text-lg text-ink-700">
          Notre équipe étudie votre bien avec attention et vous propose un rendez-vous téléphonique dans les 24 heures ouvrées.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-bronze">
      <h3 className="font-display font-bold text-2xl uppercase text-ink-900">
        Confiez-nous votre bien
      </h3>
      <p className="mt-2 text-sm text-ink-500 font-serif italic">
        Étude gratuite et sans engagement.
      </p>
      <div className="mt-6 grid grid-cols-2 gap-4">
        {[
          ["Prénom", "text", true],
          ["Nom", "text", true],
          ["Téléphone", "tel", true],
          ["Email", "email", true],
        ].map(([label, type, required]) => (
          <div key={label as string}>
            <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">{label}</label>
            <input type={type as string} required={required as boolean} className="field mt-1.5" />
          </div>
        ))}
        <div className="col-span-2">
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Localisation du bien</label>
          <input required className="field mt-1.5" placeholder="Ex : Almadies, Ngor, Saly, Ngaparou…" />
        </div>
        <div>
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Type de bien</label>
          <select className="field mt-1.5" defaultValue="Appartement">
            <option>Appartement</option>
            <option>Villa</option>
            <option>Studio</option>
            <option>Duplex / Penthouse</option>
            <option>Autre</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Nombre de chambres</label>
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
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Message</label>
          <textarea rows={4} className="field mt-1.5 resize-none" placeholder="Parlez-nous de votre bien, de vos objectifs et de vos disponibilités." />
        </div>
      </div>
      <button type="submit" className="btn-bronze mt-6 w-full">
        Envoyer ma demande
        <Send className="h-4 w-4" />
      </button>
      <p className="mt-3 text-center text-[10px] uppercase tracking-[0.25em] text-ink-500">
        Vos informations restent strictement confidentielles
      </p>
    </form>
  );
}

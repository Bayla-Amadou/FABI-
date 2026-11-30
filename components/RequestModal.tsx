"use client";

import { useState } from "react";
import { X, Send, Loader2, CheckCircle2, AlertTriangle, MessageCircle } from "lucide-react";
import { Apartment, formatXOF } from "@/lib/apartments";
import { site } from "@/lib/site";

type Props = {
  apartment: Apartment;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  grandTotal: number;
  onClose: () => void;
};

export default function RequestModal({
  apartment, checkIn, checkOut, guests, nights, grandTotal, onClose,
}: Props) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<{ orderId: string } | null>(null);

  const nameOk = fullName.trim().length > 1;
  const emailOk = /@/.test(email);
  const phoneOk = phone.replace(/\D/g, "").length >= 8;
  const canSubmit = nameOk && emailOk && phoneOk && !loading;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/booking/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apartmentSlug: apartment.slug,
          checkIn, checkOut, guests, fullName, email, phone, message,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Erreur lors de l'envoi de la demande.");
      }
      setSent({ orderId: data.orderId });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur inconnue");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[90] bg-ink-900/70 backdrop-blur-sm flex items-start md:items-center justify-center p-4 overflow-y-auto"
      role="dialog"
    >
      <div className="w-full max-w-xl rounded-3xl bg-white shadow-premium">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-ink-100">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-bronze">
              Demande de réservation
            </p>
            <p className="font-display font-bold uppercase text-ink-900 mt-0.5">
              {apartment.name}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-800 hover:border-bronze hover:text-bronze transition"
            aria-label="Fermer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Summary strip */}
        <div className="px-6 py-4 border-b border-ink-100 flex items-center justify-between gap-4 text-xs text-ink-600 bg-paper-100">
          <span>
            {new Date(checkIn).toLocaleDateString("fr-FR")} → {new Date(checkOut).toLocaleDateString("fr-FR")}
            {" "}· {nights} nuit{nights > 1 ? "s" : ""} · {guests} voyageur{guests > 1 ? "s" : ""}
          </span>
          <span className="font-display font-bold text-base text-ink-900">
            {formatXOF(grandTotal)}
          </span>
        </div>

        {/* Body */}
        <div className="p-6">
          {sent ? (
            <div className="text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
              <h3 className="mt-4 font-display font-bold text-2xl uppercase text-ink-900">
                Demande envoyée
              </h3>
              <p className="mt-3 font-serif italic text-lg text-ink-700 leading-snug">
                Merci {fullName.split(" ")[0]}. Notre équipe examine votre demande et vous recontacte sous 24h avec votre lien de paiement.
              </p>
              <p className="mt-6 text-[10px] uppercase tracking-[0.28em] text-ink-500">
                Référence : <span className="text-ink-800">{sent.orderId}</span>
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-bronze"
                >
                  <MessageCircle className="h-4 w-4" /> Discuter sur WhatsApp
                </a>
                <button type="button" onClick={onClose} className="btn-bronze">
                  Fermer
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <p className="text-sm text-ink-600 mb-5">
                Laissez-nous vos coordonnées. Notre équipe valide votre demande et vous envoie le lien de paiement par email ou WhatsApp.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Nom complet</label>
                  <input required value={fullName} onChange={(e) => setFullName(e.target.value)} className="field mt-1.5" placeholder="Prénom et nom" />
                </div>
                <div>
                  <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Email</label>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="field mt-1.5" placeholder="vous@email.com" />
                </div>
                <div>
                  <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Téléphone / WhatsApp</label>
                  <input required value={phone} onChange={(e) => setPhone(e.target.value)} className="field mt-1.5" placeholder="+221 …" />
                </div>
                <div className="col-span-2">
                  <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Message (optionnel)</label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="field mt-1.5 resize-none"
                    placeholder="Préférences, occasion spéciale, transferts, services souhaités…"
                  />
                </div>
              </div>

              {error && (
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                  <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={!canSubmit}
                className="btn-bronze mt-6 w-full disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Envoi en cours…</>
                ) : (
                  <>Envoyer la demande <Send className="h-4 w-4" /></>
                )}
              </button>
              <p className="mt-3 text-center text-[10px] uppercase tracking-[0.25em] text-ink-500">
                Aucun paiement à cette étape · Validation sous 24h
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

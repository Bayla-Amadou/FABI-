"use client";

import { useMemo, useState } from "react";
import { Send, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { Apartment, formatXOF } from "@/lib/apartments";

type Mode = "booking" | "payment";

export default function BookingForm({ apartment }: { apartment?: Apartment }) {
  const [mode, setMode] = useState<Mode>("payment");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const ms = new Date(checkOut).getTime() - new Date(checkIn).getTime();
    const n = Math.round(ms / (1000 * 60 * 60 * 24));
    return n > 0 ? n : 0;
  }, [checkIn, checkOut]);

  const total = apartment ? apartment.price * (nights || 1) : 0;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (mode === "booking") {
      // Simple demand — no payment flow yet
      setSent(true);
      return;
    }

    // Payment flow via SamirPay
    if (!apartment) {
      setError("Appartement introuvable.");
      return;
    }
    if (nights <= 0) {
      setError("Choisissez des dates d'arrivée et de départ valides.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/samirpay/init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apartmentSlug: apartment.slug,
          checkIn,
          checkOut,
          guests,
          fullName,
          email,
          phone,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.redirectUrl) {
        throw new Error(data.error || "Échec de l'initialisation du paiement.");
      }
      window.location.href = data.redirectUrl;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur inconnue");
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="card-bronze text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h3 className="mt-4 font-display font-bold text-2xl text-ink-900 uppercase">
          Demande envoyée
        </h3>
        <p className="mt-3 text-sm text-ink-700 font-serif italic text-lg">
          Un conseiller FABI vous recontacte sous 24h pour finaliser votre séjour.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-bronze">
      {apartment && (
        <div className="mb-6 pb-6 border-b border-bronze/20">
          <p className="text-[10px] uppercase tracking-[0.28em] text-ink-500">
            À partir de
          </p>
          <p className="mt-1 font-display font-black text-3xl text-ink-900">
            {formatXOF(apartment.price)}
            <span className="ml-1 text-sm font-sans uppercase tracking-widest text-ink-500">/ nuit</span>
          </p>
          {nights > 0 && (
            <p className="mt-3 text-xs uppercase tracking-[0.25em] text-bronze">
              Total {nights} nuit{nights > 1 ? "s" : ""} ·{" "}
              <span className="text-ink-900">{formatXOF(total)}</span>
            </p>
          )}
        </div>
      )}

      <h3 className="font-display font-bold text-2xl uppercase text-ink-900">
        {mode === "payment" ? "Réserver & payer" : "Demande de réservation"}
      </h3>
      <p className="mt-2 text-sm text-ink-500 font-serif italic">
        {mode === "payment"
          ? "Paiement sécurisé via SamirPay (Wave, Orange Money, carte bancaire…)"
          : "Un conseiller vous répond sous 24h."}
      </p>

      {apartment && (
        <div className="mt-4 inline-flex rounded-full border border-bronze/30 p-1 text-[10px] font-medium uppercase tracking-[0.25em]">
          <button
            type="button"
            onClick={() => setMode("payment")}
            className={`rounded-full px-4 py-1.5 transition ${mode === "payment" ? "bg-bronze text-white" : "text-ink-600"}`}
          >
            Payer en ligne
          </button>
          <button
            type="button"
            onClick={() => setMode("booking")}
            className={`rounded-full px-4 py-1.5 transition ${mode === "booking" ? "bg-bronze text-white" : "text-ink-600"}`}
          >
            Juste une demande
          </button>
        </div>
      )}

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Arrivée</label>
          <input type="date" required value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="field mt-1.5" />
        </div>
        <div>
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Départ</label>
          <input type="date" required value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="field mt-1.5" />
        </div>
        <div className="col-span-2">
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Voyageurs</label>
          <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="field mt-1.5">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>{n} voyageur{n > 1 ? "s" : ""}</option>
            ))}
          </select>
        </div>
        <div className="col-span-2">
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Nom complet</label>
          <input required value={fullName} onChange={(e) => setFullName(e.target.value)} className="field mt-1.5" placeholder="Prénom et nom" />
        </div>
        <div className="col-span-2 md:col-span-1">
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Email</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="field mt-1.5" placeholder="vous@email.com" />
        </div>
        <div className="col-span-2 md:col-span-1">
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Téléphone</label>
          <input required value={phone} onChange={(e) => setPhone(e.target.value)} className="field mt-1.5" placeholder="+221 …" />
        </div>
        <div className="col-span-2">
          <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Message (optionnel)</label>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="field mt-1.5 resize-none"
            placeholder="Préférences, occasions spéciales, transferts, services souhaités…"
          />
        </div>
      </div>

      {error && (
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
          <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <button type="submit" disabled={loading} className="btn-bronze mt-6 w-full disabled:opacity-60">
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Redirection…
          </>
        ) : mode === "payment" ? (
          <>Payer {total > 0 ? formatXOF(total) : "en ligne"}<Send className="h-4 w-4" /></>
        ) : (
          <>Envoyer ma demande<Send className="h-4 w-4" /></>
        )}
      </button>
      <p className="mt-3 text-center text-[10px] uppercase tracking-[0.25em] text-ink-500">
        {mode === "payment"
          ? "Paiement 100% sécurisé par SamirPay"
          : "Aucun paiement à cette étape"}
      </p>
    </form>
  );
}

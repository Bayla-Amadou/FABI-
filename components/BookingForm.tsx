"use client";

import { useMemo, useState } from "react";
import { Send, CheckCircle2, AlertTriangle, Loader2, Calendar as CalendarIcon, X } from "lucide-react";
import { Apartment, formatXOF } from "@/lib/apartments";
import DateRangeCalendar, { DateRange } from "./DateRangeCalendar";

type Mode = "booking" | "payment";

const MONTH_FR = ["jan.", "fév.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
function prettyDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTH_FR[m - 1]} ${y}`;
}
function nightsBetween(a: string | null, b: string | null) {
  if (!a || !b) return 0;
  const d1 = new Date(a).getTime();
  const d2 = new Date(b).getTime();
  const n = Math.round((d2 - d1) / 86400000);
  return n > 0 ? n : 0;
}

export default function BookingForm({ apartment }: { apartment?: Apartment }) {
  const [mode, setMode] = useState<Mode>("payment");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [calendarOpen, setCalendarOpen] = useState(false);

  const [range, setRange] = useState<DateRange>({ checkIn: null, checkOut: null });
  const [guests, setGuests] = useState(2);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const nights = useMemo(() => nightsBetween(range.checkIn, range.checkOut), [range]);
  const total = apartment ? apartment.price * (nights || 1) : 0;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!range.checkIn || !range.checkOut || nights <= 0) {
      setError("Choisissez des dates d'arrivée et de départ.");
      return;
    }

    if (mode === "booking") {
      setSent(true);
      return;
    }

    if (!apartment) {
      setError("Appartement introuvable.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/samirpay/init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apartmentSlug: apartment.slug,
          checkIn: range.checkIn,
          checkOut: range.checkOut,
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
        <h3 className="mt-4 font-display font-bold text-2xl text-ink-900 uppercase">Demande envoyée</h3>
        <p className="mt-3 text-sm text-ink-700 font-serif italic text-lg">
          Un conseiller FABI vous recontacte sous 24h pour finaliser votre séjour.
        </p>
      </div>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="card-bronze">
        {apartment && (
          <div className="mb-6 pb-6 border-b border-bronze/20">
            <p className="text-[10px] uppercase tracking-[0.28em] text-ink-500">À partir de</p>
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
            <button type="button" onClick={() => setMode("payment")} className={`rounded-full px-4 py-1.5 transition ${mode === "payment" ? "bg-bronze text-white" : "text-ink-600"}`}>
              Payer en ligne
            </button>
            <button type="button" onClick={() => setMode("booking")} className={`rounded-full px-4 py-1.5 transition ${mode === "booking" ? "bg-bronze text-white" : "text-ink-600"}`}>
              Juste une demande
            </button>
          </div>
        )}

        {/* Dates — opens calendar modal */}
        <button
          type="button"
          onClick={() => setCalendarOpen(true)}
          className="mt-6 w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-left hover:border-bronze transition"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Dates du séjour</p>
              <p className="mt-1 text-sm text-ink-900">
                {range.checkIn && range.checkOut ? (
                  <>
                    {prettyDate(range.checkIn)} <span className="text-bronze mx-1">→</span> {prettyDate(range.checkOut)}
                  </>
                ) : range.checkIn ? (
                  <>Arrivée {prettyDate(range.checkIn)} · <span className="text-ink-500">choisir départ</span></>
                ) : (
                  <span className="text-ink-400">Sélectionnez vos dates</span>
                )}
              </p>
            </div>
            <CalendarIcon className="h-5 w-5 text-bronze" />
          </div>
        </button>

        <div className="mt-4 grid grid-cols-2 gap-4">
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
            <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} className="field mt-1.5 resize-none" placeholder="Préférences, occasions spéciales, transferts, services souhaités…" />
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
            <><Loader2 className="h-4 w-4 animate-spin" /> Redirection…</>
          ) : mode === "payment" ? (
            <>Payer {total > 0 ? formatXOF(total) : "en ligne"}<Send className="h-4 w-4" /></>
          ) : (
            <>Envoyer ma demande<Send className="h-4 w-4" /></>
          )}
        </button>
        <p className="mt-3 text-center text-[10px] uppercase tracking-[0.25em] text-ink-500">
          {mode === "payment" ? "Paiement 100% sécurisé par SamirPay" : "Aucun paiement à cette étape"}
        </p>
      </form>

      {calendarOpen && (
        <div className="fixed inset-0 z-[80] bg-ink-900/60 backdrop-blur-sm flex items-start md:items-center justify-center p-4 overflow-y-auto" role="dialog">
          <div className="w-full max-w-3xl rounded-3xl bg-white shadow-premium">
            <div className="flex items-center justify-between px-6 py-5 border-b border-ink-100">
              <div>
                <p className="text-[11px] uppercase tracking-[0.35em] text-bronze">Choisissez vos dates</p>
                <p className="font-serif italic text-ink-700 mt-1">Les jours en vert sont disponibles.</p>
              </div>
              <button
                type="button"
                onClick={() => setCalendarOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-800 hover:border-bronze hover:text-bronze transition"
                aria-label="Fermer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-4 md:p-6">
              <DateRangeCalendar
                value={range}
                onChange={setRange}
                unavailable={apartment?.unavailable}
                months={2}
              />
            </div>
            <div className="px-6 py-5 border-t border-ink-100 flex items-center justify-between gap-4">
              <div className="text-xs text-ink-600">
                {range.checkIn && range.checkOut ? (
                  <>
                    <strong className="text-ink-900">{nights} nuit{nights > 1 ? "s" : ""}</strong>
                    {apartment && (
                      <> · <strong className="text-ink-900">{formatXOF(total)}</strong></>
                    )}
                  </>
                ) : (
                  <>Sélectionnez une arrivée et un départ</>
                )}
              </div>
              <button
                type="button"
                disabled={!range.checkIn || !range.checkOut}
                onClick={() => setCalendarOpen(false)}
                className="btn-bronze !py-2.5 !px-6 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Valider
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

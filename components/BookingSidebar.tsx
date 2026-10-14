"use client";

import { useMemo, useState } from "react";
import { Users, Clock, Minus, Plus } from "lucide-react";
import { Apartment, formatXOF } from "@/lib/apartments";
import DateRangeCalendar, { DateRange } from "./DateRangeCalendar";
import PaymentModal from "./PaymentModal";

export default function BookingSidebar({ apartment }: { apartment: Apartment }) {
  const [range, setRange] = useState<DateRange>({ checkIn: null, checkOut: null });
  const [guests, setGuests] = useState(2);
  const [paymentOpen, setPaymentOpen] = useState(false);

  const minNights = apartment.minNights ?? 1;
  const checkInTime = apartment.checkInTime ?? "15:00";
  const checkOutTime = apartment.checkOutTime ?? "11:00";
  const cleaningFee = apartment.cleaningFee ?? 0;

  const nights = useMemo(() => {
    if (!range.checkIn || !range.checkOut) return 0;
    const n = Math.round(
      (new Date(range.checkOut).getTime() - new Date(range.checkIn).getTime()) / 86400000
    );
    return n > 0 ? n : 0;
  }, [range]);

  const stayTotal = nights * apartment.price;
  const serviceFee = Math.round(stayTotal * 0.05); // 5% service fee example
  const grandTotal = stayTotal + cleaningFee + serviceFee;

  const canReserve = nights >= minNights;

  return (
    <aside className="lg:sticky lg:top-28 h-max">
      <div className="rounded-2xl border border-bronze/25 bg-white p-6 md:p-7 shadow-card">
        {/* Price header */}
        <div className="flex items-baseline justify-between gap-3">
          <div>
            <p className="font-display font-black text-3xl text-ink-900">
              {formatXOF(apartment.price)}
            </p>
            <p className="text-xs uppercase tracking-[0.25em] text-ink-500 mt-1">
              Par nuit
            </p>
          </div>
          <div className="text-right">
            <div className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.25em] text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Disponible
            </div>
          </div>
        </div>

        {/* Inline calendar — always visible */}
        <div className="mt-6">
          <DateRangeCalendar
            value={range}
            onChange={setRange}
            unavailable={apartment.unavailable}
            minNights={minNights}
            months={1}
          />
        </div>

        {/* Check-in / out hours */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-ink-100 bg-paper-100 px-4 py-3">
            <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">
              Arrivée
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-ink-900">
              <Clock className="h-3.5 w-3.5 text-bronze" />
              {range.checkIn ? prettyDate(range.checkIn) : "—"}
            </p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-ink-500 mt-1">
              dès {checkInTime}
            </p>
          </div>
          <div className="rounded-xl border border-ink-100 bg-paper-100 px-4 py-3">
            <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">
              Départ
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-ink-900">
              <Clock className="h-3.5 w-3.5 text-bronze" />
              {range.checkOut ? prettyDate(range.checkOut) : "—"}
            </p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-ink-500 mt-1">
              avant {checkOutTime}
            </p>
          </div>
        </div>

        {/* Guests selector */}
        <div className="mt-4 rounded-xl border border-ink-100 bg-paper-100 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-bronze" />
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">
                Voyageurs
              </p>
              <p className="text-sm font-medium text-ink-900">
                {guests} voyageur{guests > 1 ? "s" : ""}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              className="h-8 w-8 rounded-full border border-bronze/40 text-bronze hover:bg-bronze hover:text-white transition disabled:opacity-30"
              disabled={guests <= 1}
              aria-label="Moins"
            >
              <Minus className="h-3.5 w-3.5 mx-auto" />
            </button>
            <button
              type="button"
              onClick={() => setGuests((g) => Math.min(apartment.capacity, g + 1))}
              className="h-8 w-8 rounded-full border border-bronze/40 text-bronze hover:bg-bronze hover:text-white transition disabled:opacity-30"
              disabled={guests >= apartment.capacity}
              aria-label="Plus"
            >
              <Plus className="h-3.5 w-3.5 mx-auto" />
            </button>
          </div>
        </div>

        {/* Pricing breakdown */}
        {nights > 0 && (
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex items-center justify-between text-ink-700">
              <span className="underline-offset-2">
                {formatXOF(apartment.price)} × {nights} nuit{nights > 1 ? "s" : ""}
              </span>
              <span>{formatXOF(stayTotal)}</span>
            </div>
            {cleaningFee > 0 && (
              <div className="flex items-center justify-between text-ink-700">
                <span>Frais de ménage</span>
                <span>{formatXOF(cleaningFee)}</span>
              </div>
            )}
            {serviceFee > 0 && (
              <div className="flex items-center justify-between text-ink-700">
                <span>Frais de service FABI</span>
                <span>{formatXOF(serviceFee)}</span>
              </div>
            )}
            <div className="pt-3 border-t border-ink-100 flex items-center justify-between font-display font-bold text-lg text-ink-900">
              <span>Total</span>
              <span>{formatXOF(grandTotal)}</span>
            </div>
          </div>
        )}

        {/* CTA */}
        <button
          type="button"
          onClick={() => setPaymentOpen(true)}
          disabled={!canReserve}
          className="btn-bronze mt-6 w-full disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {nights === 0
            ? "Choisissez vos dates"
            : nights < minNights
            ? `${minNights} nuits minimum`
            : "Réserver"}
        </button>
        <p className="mt-3 text-center text-[10px] uppercase tracking-[0.25em] text-ink-500">
          Paiement 100% sécurisé · Vous ne serez pas débité tout de suite
        </p>
      </div>

      {paymentOpen && range.checkIn && range.checkOut && (
        <PaymentModal
          apartment={apartment}
          checkIn={range.checkIn}
          checkOut={range.checkOut}
          guests={guests}
          nights={nights}
          grandTotal={grandTotal}
          onClose={() => setPaymentOpen(false)}
        />
      )}
    </aside>
  );
}

const MONTH_FR = ["jan.", "fév.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
function prettyDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTH_FR[m - 1]} ${y}`;
}

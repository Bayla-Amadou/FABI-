"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type DateRange = { checkIn: string | null; checkOut: string | null };
export type UnavailableRange = { from: string; to: string };

function pad(n: number) {
  return n.toString().padStart(2, "0");
}
function fmt(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function parse(s: string) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function startOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}
function addMonths(d: Date, n: number) {
  return new Date(d.getFullYear(), d.getMonth() + n, 1);
}
function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}
function diffDays(a: Date, b: Date) {
  const ms = b.getTime() - a.getTime();
  return Math.round(ms / 86400000);
}

const MONTH_FR = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
];
const WEEKDAYS_FR = ["L", "M", "M", "J", "V", "S", "D"];

function buildBlockedSet(ranges: UnavailableRange[] = []): Set<string> {
  const set = new Set<string>();
  for (const r of ranges) {
    const start = parse(r.from);
    const end = parse(r.to);
    const cur = new Date(start);
    while (cur <= end) {
      set.add(fmt(cur));
      cur.setDate(cur.getDate() + 1);
    }
  }
  return set;
}

export default function DateRangeCalendar({
  value,
  onChange,
  unavailable = [],
  months = 2,
  minNights = 1,
}: {
  value: DateRange;
  onChange: (v: DateRange) => void;
  unavailable?: UnavailableRange[];
  months?: number;
  minNights?: number;
}) {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);
  const [cursor, setCursor] = useState<Date>(() => startOfMonth(today));
  const [hover, setHover] = useState<string | null>(null);

  const blocked = useMemo(() => buildBlockedSet(unavailable), [unavailable]);

  const checkIn = value.checkIn ? parse(value.checkIn) : null;
  const checkOut = value.checkOut ? parse(value.checkOut) : null;

  function isBlocked(d: Date) {
    return blocked.has(fmt(d));
  }
  function isPast(d: Date) {
    return d < today;
  }
  function hoveredRangeHasBlock(fromStr: string, toStr: string) {
    const from = parse(fromStr);
    const to = parse(toStr);
    const cur = new Date(from);
    cur.setDate(cur.getDate() + 1); // exclusive of check-in itself
    while (cur < to) {
      if (blocked.has(fmt(cur))) return true;
      cur.setDate(cur.getDate() + 1);
    }
    return false;
  }

  function handleClick(d: Date) {
    const s = fmt(d);
    // Case 1: no check-in yet → set check-in
    if (!checkIn) {
      onChange({ checkIn: s, checkOut: null });
      return;
    }
    // Case 2: both set, OR click before current check-in → restart
    if ((checkIn && checkOut) || d <= checkIn) {
      onChange({ checkIn: s, checkOut: null });
      return;
    }
    // Case 3: check-in set, click a later date → validate as check-out
    const nights = diffDays(checkIn, d);
    if (nights < minNights) return;
    if (hoveredRangeHasBlock(fmt(checkIn), s)) {
      // Range contains a blocked night — reset check-in to this click
      onChange({ checkIn: s, checkOut: null });
      return;
    }
    onChange({ checkIn: value.checkIn, checkOut: s });
  }

  const monthsToShow = useMemo(() => {
    return Array.from({ length: months }, (_, i) => addMonths(cursor, i));
  }, [cursor, months]);

  const canPrev = cursor > startOfMonth(today);

  return (
    <div className="rounded-2xl border border-bronze/25 bg-white p-4 md:p-6">
      {/* Nav */}
      <div className="flex items-center justify-between mb-5">
        <button
          type="button"
          onClick={() => canPrev && setCursor(addMonths(cursor, -1))}
          disabled={!canPrev}
          aria-label="Mois précédent"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-bronze/30 text-bronze disabled:opacity-30 disabled:cursor-not-allowed hover:bg-bronze hover:text-white transition"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.2em] text-ink-500">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Disponible
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-red-400" /> Occupé
          </span>
        </div>
        <button
          type="button"
          onClick={() => setCursor(addMonths(cursor, 1))}
          aria-label="Mois suivant"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-bronze/30 text-bronze hover:bg-bronze hover:text-white transition"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className={`grid gap-8 ${months > 1 ? "md:grid-cols-2" : "grid-cols-1"}`}>
        {monthsToShow.map((m) => (
          <MonthView
            key={m.toISOString()}
            month={m}
            today={today}
            checkIn={checkIn}
            checkOut={checkOut}
            hover={hover}
            onHover={setHover}
            onClick={handleClick}
            isBlocked={isBlocked}
            isPast={isPast}
          />
        ))}
      </div>

      {/* Status line */}
      <div className="mt-5 pt-4 border-t border-ink-100 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-600">
        <div>
          {!checkIn && <span>Choisissez votre date d'arrivée</span>}
          {checkIn && !checkOut && (
            <span>
              Arrivée : <strong className="text-ink-900">{formatPretty(checkIn)}</strong> — choisissez votre départ
            </span>
          )}
          {checkIn && checkOut && (
            <span>
              <strong className="text-ink-900">{formatPretty(checkIn)}</strong> →{" "}
              <strong className="text-ink-900">{formatPretty(checkOut)}</strong>{" "}
              · {diffDays(checkIn, checkOut)} nuit{diffDays(checkIn, checkOut) > 1 ? "s" : ""}
            </span>
          )}
        </div>
        {(checkIn || checkOut) && (
          <button
            type="button"
            onClick={() => onChange({ checkIn: null, checkOut: null })}
            className="text-[11px] uppercase tracking-[0.25em] text-bronze hover:text-bronze-dark"
          >
            Réinitialiser
          </button>
        )}
      </div>
    </div>
  );
}

function formatPretty(d: Date) {
  return `${d.getDate()} ${MONTH_FR[d.getMonth()].toLowerCase()} ${d.getFullYear()}`;
}

function MonthView({
  month,
  today,
  checkIn,
  checkOut,
  hover,
  onHover,
  onClick,
  isBlocked,
  isPast,
}: {
  month: Date;
  today: Date;
  checkIn: Date | null;
  checkOut: Date | null;
  hover: string | null;
  onHover: (s: string | null) => void;
  onClick: (d: Date) => void;
  isBlocked: (d: Date) => boolean;
  isPast: (d: Date) => boolean;
}) {
  const first = startOfMonth(month);
  const lastDay = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  // Monday-first offset: JS getDay() returns 0=Sunday → we want 0=Monday
  const firstDow = (first.getDay() + 6) % 7;

  const cells: (Date | null)[] = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= lastDay; d++) {
    cells.push(new Date(month.getFullYear(), month.getMonth(), d));
  }
  while (cells.length % 7 !== 0) cells.push(null);

  const hoverDate = hover ? new Date(parseInt(hover.slice(0, 4)), parseInt(hover.slice(5, 7)) - 1, parseInt(hover.slice(8, 10))) : null;

  function inPreviewRange(d: Date) {
    if (!checkIn || checkOut || !hoverDate) return false;
    return d > checkIn && d <= hoverDate;
  }
  function inSelectedRange(d: Date) {
    if (!checkIn || !checkOut) return false;
    return d > checkIn && d < checkOut;
  }

  return (
    <div>
      <p className="text-center font-display font-bold text-base uppercase tracking-wider text-ink-900 mb-4">
        {MONTH_FR[month.getMonth()]} {month.getFullYear()}
      </p>
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-medium uppercase tracking-widest text-ink-400 mb-2">
        {WEEKDAYS_FR.map((d, i) => <span key={i}>{d}</span>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (!d) return <span key={i} />;
          const dStr = fmt(d);
          const blocked = isBlocked(d);
          const past = isPast(d);
          const isCheckIn = checkIn && sameDay(d, checkIn);
          const isCheckOut = checkOut && sameDay(d, checkOut);
          const isRangeMid = inSelectedRange(d);
          const isPreviewMid = inPreviewRange(d);
          const disabled = past || blocked;

          let cls =
            "relative h-10 w-full rounded-full text-xs font-medium transition flex items-center justify-center ";
          if (past) {
            cls += "text-ink-200 line-through cursor-not-allowed";
          } else if (blocked) {
            cls +=
              "text-red-500 bg-red-50 line-through cursor-not-allowed border border-red-100";
          } else if (isCheckIn || isCheckOut) {
            cls += "bg-bronze text-white shadow-sm";
          } else if (isRangeMid || isPreviewMid) {
            cls += "bg-bronze/15 text-ink-900";
          } else {
            cls +=
              "text-ink-800 hover:bg-emerald-50 hover:text-emerald-700 cursor-pointer";
          }

          return (
            <button
              key={i}
              type="button"
              disabled={disabled}
              onClick={() => !disabled && onClick(d)}
              onMouseEnter={() => !disabled && onHover(dStr)}
              onMouseLeave={() => onHover(null)}
              className={cls}
              aria-label={dStr}
            >
              {d.getDate()}
              {!disabled && !isCheckIn && !isCheckOut && !isRangeMid && !isPreviewMid && (
                <span className="absolute bottom-1.5 h-1 w-1 rounded-full bg-emerald-500" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

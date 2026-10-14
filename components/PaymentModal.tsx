"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  X, ChevronLeft, Loader2, CheckCircle2, AlertTriangle, Smartphone,
  CreditCard, ScanLine, ExternalLink,
} from "lucide-react";
import { Apartment, formatXOF } from "@/lib/apartments";

type Props = {
  apartment: Apartment;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  grandTotal: number;
  onClose: () => void;
};

type Step = "contact" | "method" | "action";

type Operator = {
  id: "WAVE" | "ORANGE_MONEY" | "CREDIT_CARD" | "FREE_MONEY" | "WIZALL" | "KPAY";
  label: string;
  sublabel: string;
  bg: string;
  text: string;
  Icon: React.ReactNode;
};

const OPERATORS: Operator[] = [
  {
    id: "WAVE",
    label: "Wave",
    sublabel: "Scan QR ou deep link",
    bg: "bg-[#1DC8F2]",
    text: "text-white",
    Icon: <span className="font-black italic text-xl">W</span>,
  },
  {
    id: "ORANGE_MONEY",
    label: "Orange Money",
    sublabel: "Maxit · OM",
    bg: "bg-[#FF7900]",
    text: "text-white",
    Icon: <span className="font-black text-xs tracking-tight">OM</span>,
  },
  {
    id: "CREDIT_CARD",
    label: "Carte bancaire",
    sublabel: "Visa · Mastercard",
    bg: "bg-ink-900",
    text: "text-white",
    Icon: <CreditCard className="h-5 w-5" />,
  },
  {
    id: "FREE_MONEY",
    label: "Free Money",
    sublabel: "Validation push",
    bg: "bg-[#CC0033]",
    text: "text-white",
    Icon: <span className="font-black text-xs">FM</span>,
  },
  {
    id: "WIZALL",
    label: "Wizall",
    sublabel: "Validation push",
    bg: "bg-[#F7A600]",
    text: "text-ink-900",
    Icon: <span className="font-black text-xs">WZ</span>,
  },
  {
    id: "KPAY",
    label: "Kpay",
    sublabel: "Validation push",
    bg: "bg-[#6A1B9A]",
    text: "text-white",
    Icon: <span className="font-black text-xs">KP</span>,
  },
];

type DirectResponse = {
  ok?: boolean;
  orderId?: string;
  transactionId?: string;
  paymentMode?: "REDIRECT" | "PUSH";
  url?: string | null;
  urls?: { MAXIT?: string; OM?: string } | null;
  qrCode?: string | null;
  instruction?: string;
  error?: string;
};

export default function PaymentModal({
  apartment, checkIn, checkOut, guests, nights, grandTotal, onClose,
}: Props) {
  const router = useRouter();
  const [step, setStep] = useState<Step>("contact");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [operator, setOperator] = useState<Operator | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resp, setResp] = useState<DirectResponse | null>(null);
  const [status, setStatus] = useState<string>("PENDING");

  // Polling the transaction status once we have a transactionId
  const pollTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (!resp?.transactionId) return;
    pollTimer.current = setInterval(async () => {
      try {
        const r = await fetch(`/api/samirpay/status/${resp.transactionId}`);
        const data = await r.json();
        if (data.status) setStatus(data.status);
        if (data.status === "SUCCESS") {
          clear();
          router.push(`/paiement/succes?order=${resp.orderId ?? ""}`);
        }
        if (data.status === "FAILED" || data.status === "CANCELLED") {
          clear();
          setError("Le paiement a été annulé ou a échoué.");
        }
      } catch {
        /* keep polling */
      }
    }, 3000);
    const clear = () => {
      if (pollTimer.current) clearInterval(pollTimer.current);
      pollTimer.current = null;
    };
    return clear;
  }, [resp?.transactionId, resp?.orderId, router]);

  async function handlePay(op: Operator) {
    setError(null);
    setLoading(true);
    setOperator(op);
    try {
      const res = await fetch("/api/samirpay/direct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apartmentSlug: apartment.slug,
          checkIn, checkOut, guests, fullName, email, phone, message,
          operator: op.id,
        }),
      });
      const data = (await res.json()) as DirectResponse;
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Impossible d'initier le paiement.");
      }

      // Card → redirect directly to the hosted card page (unavoidable)
      if (op.id === "CREDIT_CARD" && data.url) {
        window.location.href = data.url;
        return;
      }

      setResp(data);
      setStep("action");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur inconnue");
    } finally {
      setLoading(false);
    }
  }

  const nameOk = fullName.trim().length > 1;
  const emailOk = /@/.test(email);
  const phoneOk = phone.replace(/\D/g, "").length >= 8;
  const contactOk = nameOk && emailOk && phoneOk;

  return (
    <div
      className="fixed inset-0 z-[90] bg-ink-900/70 backdrop-blur-sm flex items-start md:items-center justify-center p-4 overflow-y-auto"
      role="dialog"
    >
      <div className="w-full max-w-xl rounded-3xl bg-white shadow-premium">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-ink-100">
          <div className="flex items-center gap-3">
            {step !== "contact" && (
              <button
                type="button"
                onClick={() => setStep(step === "action" ? "method" : "contact")}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 hover:border-bronze hover:text-bronze transition"
                aria-label="Retour"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            )}
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-bronze">
                {step === "contact" && "Étape 1 / 3 · Vos coordonnées"}
                {step === "method" && "Étape 2 / 3 · Moyen de paiement"}
                {step === "action" && "Étape 3 / 3 · Confirmation"}
              </p>
              <p className="font-display font-bold uppercase text-ink-900 mt-0.5">
                {apartment.name}
              </p>
            </div>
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
          {step === "contact" && (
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
                <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Téléphone</label>
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} className="field mt-1.5" placeholder="+221 …" />
                <p className="mt-1.5 text-[10px] text-ink-500">
                  Utilisé pour les validations mobile money (Wave, Orange, …).
                </p>
              </div>
              <div className="col-span-2">
                <label className="text-[10px] font-medium uppercase tracking-[0.25em] text-ink-500">Message (optionnel)</label>
                <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} className="field mt-1.5 resize-none" placeholder="Préférences, transferts, services souhaités…" />
              </div>
              <div className="col-span-2 mt-2">
                <button
                  type="button"
                  disabled={!contactOk}
                  onClick={() => setStep("method")}
                  className="btn-bronze w-full disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Continuer vers le paiement
                </button>
              </div>
            </div>
          )}

          {step === "method" && (
            <>
              <p className="text-sm text-ink-600 mb-5">
                Choisissez votre moyen de paiement. Vous serez débité uniquement à la confirmation.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {OPERATORS.map((op) => (
                  <button
                    key={op.id}
                    type="button"
                    disabled={loading}
                    onClick={() => handlePay(op)}
                    className="group relative rounded-2xl border border-ink-100 bg-white p-4 text-left hover:border-bronze hover:shadow-card transition disabled:opacity-50"
                  >
                    <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${op.bg} ${op.text}`}>
                      {op.Icon}
                    </div>
                    <p className="mt-3 font-display font-bold text-sm uppercase text-ink-900">
                      {op.label}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-ink-500 mt-0.5">
                      {op.sublabel}
                    </p>
                    {loading && operator?.id === op.id && (
                      <Loader2 className="absolute top-4 right-4 h-4 w-4 animate-spin text-bronze" />
                    )}
                  </button>
                ))}
              </div>

              {error && (
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                  <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
            </>
          )}

          {step === "action" && operator && resp && (
            <ActionPanel operator={operator} resp={resp} status={status} error={error} />
          )}
        </div>
      </div>
    </div>
  );
}

function ActionPanel({
  operator, resp, status, error,
}: {
  operator: Operator;
  resp: DirectResponse;
  status: string;
  error: string | null;
}) {
  // Wave / Orange Money REDIRECT with QR code or deep link
  // Push operators : just a waiting screen
  const isWave = operator.id === "WAVE";
  const isOrange = operator.id === "ORANGE_MONEY";
  const isPush = resp.paymentMode === "PUSH";

  return (
    <div>
      {/* Instruction */}
      <div className="rounded-2xl border border-bronze/25 bg-paper-100 p-5 text-center">
        <div className={`mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl ${operator.bg} ${operator.text}`}>
          {operator.Icon}
        </div>
        <h4 className="mt-4 font-display font-bold text-xl uppercase text-ink-900">
          {isWave && "Payer avec Wave"}
          {isOrange && "Payer avec Orange Money"}
          {isPush && `Validez sur votre téléphone`}
        </h4>
        <p className="mt-2 text-sm text-ink-600">
          {resp.instruction ||
            (isPush
              ? "Une notification de paiement a été envoyée sur votre téléphone. Validez-la pour terminer."
              : "Scannez le QR Code ou ouvrez le lien dans votre application.")}
        </p>
      </div>

      {/* Wave : URL = deep link / QR */}
      {isWave && resp.url && (
        <div className="mt-6 grid gap-4">
          <QrPanel url={resp.url} />
          <a href={resp.url} target="_blank" rel="noopener noreferrer" className="btn-bronze w-full">
            <ExternalLink className="h-4 w-4" />
            Ouvrir Wave
          </a>
        </div>
      )}

      {/* Orange Money : qrCode PNG base64 + deep links */}
      {isOrange && (
        <div className="mt-6 grid gap-4">
          {resp.qrCode && (
            <div className="rounded-2xl border border-ink-100 bg-white p-5 flex flex-col items-center">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-ink-500 mb-3">
                <ScanLine className="h-4 w-4" /> Scannez avec Maxit / OM
              </div>
              <img
                src={`data:image/png;base64,${resp.qrCode}`}
                alt="QR Orange Money"
                className="h-48 w-48"
              />
            </div>
          )}
          <div className="grid grid-cols-2 gap-3">
            {resp.urls?.MAXIT && (
              <a href={resp.urls.MAXIT} target="_blank" rel="noopener noreferrer" className="btn-bronze">
                Ouvrir Maxit
              </a>
            )}
            {resp.urls?.OM && (
              <a href={resp.urls.OM} target="_blank" rel="noopener noreferrer" className="btn-outline-bronze">
                Ouvrir OM
              </a>
            )}
          </div>
        </div>
      )}

      {/* Push */}
      {isPush && (
        <div className="mt-6 rounded-2xl border border-ink-100 bg-white p-6 flex items-center gap-4">
          <Smartphone className="h-10 w-10 text-bronze" />
          <div className="flex-1">
            <p className="font-display font-bold text-sm uppercase text-ink-900">
              En attente de votre validation
            </p>
            <p className="mt-1 text-xs text-ink-600">
              Nous avons envoyé une demande de paiement sur votre téléphone. Elle expire dans 1 heure.
            </p>
          </div>
          <Loader2 className="h-5 w-5 animate-spin text-bronze" />
        </div>
      )}

      {/* Live status */}
      <div className="mt-6 rounded-xl border border-ink-100 bg-paper-100 px-4 py-3 flex items-center justify-between">
        <span className="text-xs uppercase tracking-[0.25em] text-ink-500">Statut</span>
        <span className="inline-flex items-center gap-2 text-xs font-medium text-ink-900">
          {status === "SUCCESS" ? (
            <>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Paiement confirmé
            </>
          ) : status === "FAILED" || status === "CANCELLED" ? (
            <>
              <AlertTriangle className="h-4 w-4 text-red-500" /> Échec
            </>
          ) : (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-bronze" /> En attente de confirmation…
            </>
          )}
        </span>
      </div>

      {error && (
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
          <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

function QrPanel({ url }: { url: string }) {
  // Render a lightweight QR image via a public QR generator proxy.
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=10&data=${encodeURIComponent(url)}`;
  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-5 flex flex-col items-center">
      <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-ink-500 mb-3">
        <ScanLine className="h-4 w-4" /> Scannez pour payer
      </div>
      <img src={qrSrc} alt="QR Code paiement" className="h-48 w-48" />
      <p className="mt-3 text-[10px] uppercase tracking-widest text-ink-400">
        Ou cliquez sur « Ouvrir » ci-dessous
      </p>
    </div>
  );
}

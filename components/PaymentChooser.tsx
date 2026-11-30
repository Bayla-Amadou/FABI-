"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Loader2, CheckCircle2, AlertTriangle, Smartphone, ScanLine, ExternalLink,
} from "lucide-react";
import { Apartment, formatXOF } from "@/lib/apartments";
import {
  WaveLogo, OrangeMoneyLogo, FreeMoneyLogo, WizallLogo, KpayLogo, CardLogo,
} from "./operators/Logos";

type Operator = {
  id: "WAVE" | "ORANGE_MONEY" | "CREDIT_CARD" | "FREE_MONEY" | "WIZALL" | "KPAY";
  label: string;
  sublabel: string;
  Logo: React.ComponentType<{ className?: string }>;
  wide?: boolean;
};

const OPERATORS: Operator[] = [
  { id: "WAVE", label: "Wave", sublabel: "Scan QR ou deep link", Logo: WaveLogo },
  { id: "ORANGE_MONEY", label: "Orange Money", sublabel: "Maxit · OM", Logo: OrangeMoneyLogo, wide: true },
  { id: "CREDIT_CARD", label: "Carte bancaire", sublabel: "Visa · Mastercard", Logo: CardLogo, wide: true },
  { id: "FREE_MONEY", label: "Free Money", sublabel: "Validation push", Logo: FreeMoneyLogo, wide: true },
  { id: "WIZALL", label: "Wizall Money", sublabel: "Validation push", Logo: WizallLogo },
  { id: "KPAY", label: "Kpay", sublabel: "Validation push", Logo: KpayLogo },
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

type Props = {
  apartment: Apartment;
  orderId: string;
  amount: number;
  checkIn?: string;
  checkOut?: string;
  guests: number;
  fullName: string;
  email: string;
  phone: string;
};

export default function PaymentChooser({
  apartment, orderId, amount, checkIn, checkOut, guests, fullName, email, phone,
}: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [operator, setOperator] = useState<Operator | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [resp, setResp] = useState<DirectResponse | null>(null);
  const [status, setStatus] = useState<string>("PENDING");

  const pollTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (!resp?.transactionId) return;
    pollTimer.current = setInterval(async () => {
      try {
        const r = await fetch(`/api/samirpay/status/${resp.transactionId}`);
        const data = await r.json();
        if (data.status) setStatus(data.status);
        if (data.status === "SUCCESS") {
          if (pollTimer.current) clearInterval(pollTimer.current);
          router.push(`/paiement/succes?order=${orderId}`);
        }
        if (data.status === "FAILED" || data.status === "CANCELLED") {
          if (pollTimer.current) clearInterval(pollTimer.current);
          setError("Le paiement a été annulé ou a échoué.");
        }
      } catch {
        /* keep polling */
      }
    }, 3000);
    return () => {
      if (pollTimer.current) clearInterval(pollTimer.current);
    };
  }, [resp?.transactionId, orderId, router]);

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
          checkIn, checkOut, guests, fullName, email, phone,
          operator: op.id,
          amount,
        }),
      });
      const data = (await res.json()) as DirectResponse;
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Impossible d'initier le paiement.");
      }
      if (op.id === "CREDIT_CARD" && data.url) {
        window.location.href = data.url;
        return;
      }
      setResp(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur inconnue");
      setOperator(null);
    } finally {
      setLoading(false);
    }
  }

  // Step 2: show the operator-specific action panel
  if (resp && operator) {
    const isWave = operator.id === "WAVE";
    const isOrange = operator.id === "ORANGE_MONEY";
    const isPush = resp.paymentMode === "PUSH";

    return (
      <div className="rounded-2xl border border-bronze/25 bg-white shadow-card p-6 md:p-8">
        <div className="rounded-2xl bg-paper-100 p-6 text-center">
          <div className="mx-auto inline-flex items-center justify-center h-16">
            <operator.Logo className={operator.wide ? "max-h-14 w-auto" : "h-16 w-16 rounded-xl"} />
          </div>
          <h3 className="mt-4 font-display font-bold text-xl uppercase text-ink-900">
            {isWave && "Payer avec Wave"}
            {isOrange && "Payer avec Orange Money"}
            {isPush && `Validez sur votre téléphone`}
          </h3>
          <p className="mt-2 text-sm text-ink-600">
            {resp.instruction ||
              (isPush
                ? "Une notification de paiement a été envoyée sur votre téléphone. Validez-la pour terminer."
                : "Scannez le QR Code ou ouvrez le lien dans votre application.")}
          </p>
        </div>

        {isWave && resp.url && (
          <div className="mt-6 grid gap-4">
            <QrPanel url={resp.url} />
            <a href={resp.url} target="_blank" rel="noopener noreferrer" className="btn-bronze w-full">
              <ExternalLink className="h-4 w-4" /> Ouvrir Wave
            </a>
          </div>
        )}

        {isOrange && (
          <div className="mt-6 grid gap-4">
            {resp.qrCode && (
              <div className="rounded-2xl border border-ink-100 bg-white p-5 flex flex-col items-center">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-ink-500 mb-3">
                  <ScanLine className="h-4 w-4" /> Scannez avec Maxit / OM
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`data:image/png;base64,${resp.qrCode}`} alt="QR Orange Money" className="h-48 w-48" />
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

        <div className="mt-6 rounded-xl border border-ink-100 bg-paper-100 px-4 py-3 flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.25em] text-ink-500">Statut</span>
          <span className="inline-flex items-center gap-2 text-xs font-medium text-ink-900">
            {status === "SUCCESS" ? (
              <><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Paiement confirmé</>
            ) : status === "FAILED" || status === "CANCELLED" ? (
              <><AlertTriangle className="h-4 w-4 text-red-500" /> Échec</>
            ) : (
              <><Loader2 className="h-4 w-4 animate-spin text-bronze" /> En attente de confirmation…</>
            )}
          </span>
        </div>

        <button
          type="button"
          onClick={() => { setResp(null); setOperator(null); setStatus("PENDING"); setError(null); }}
          className="mt-4 w-full text-[11px] uppercase tracking-[0.25em] text-ink-500 hover:text-bronze"
        >
          ← Choisir un autre moyen de paiement
        </button>

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
            <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>
    );
  }

  // Step 1: choose a payment method
  return (
    <div className="rounded-2xl border border-bronze/25 bg-white shadow-card p-6 md:p-8">
      <h2 className="font-display font-bold text-xl uppercase text-ink-900">
        Choisissez votre moyen de paiement
      </h2>
      <p className="mt-2 text-sm text-ink-600">
        Vous serez débité {formatXOF(amount)} uniquement à la confirmation.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {OPERATORS.map((op) => (
          <button
            key={op.id}
            type="button"
            disabled={loading}
            onClick={() => handlePay(op)}
            className="group relative rounded-2xl border border-ink-100 bg-white p-4 text-left hover:border-bronze hover:shadow-card transition disabled:opacity-50"
          >
            <div className="h-12 flex items-center">
              <op.Logo className={op.wide ? "max-h-10 w-auto" : "h-12 w-12"} />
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

      <p className="mt-6 text-center text-[10px] uppercase tracking-[0.25em] text-ink-500">
        Paiement 100% sécurisé
      </p>
    </div>
  );
}

function QrPanel({ url }: { url: string }) {
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=10&data=${encodeURIComponent(url)}`;
  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-5 flex flex-col items-center">
      <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-ink-500 mb-3">
        <ScanLine className="h-4 w-4" /> Scannez pour payer
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={qrSrc} alt="QR Code paiement" className="h-48 w-48" />
    </div>
  );
}

import { NextResponse } from "next/server";
import { initPayment } from "@/lib/samirpay";
import { findApartment } from "@/lib/apartments";

export const runtime = "nodejs";

type Body = {
  apartmentSlug?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
  amount?: number; // optional override (XOF)
};

function diffNights(a?: string, b?: string): number {
  if (!a || !b) return 1;
  const start = new Date(a);
  const end = new Date(b);
  const ms = end.getTime() - start.getTime();
  const n = Math.round(ms / (1000 * 60 * 60 * 24));
  return n > 0 ? n : 1;
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const apt = body.apartmentSlug ? findApartment(body.apartmentSlug) : undefined;
  if (!apt && !body.amount) {
    return NextResponse.json(
      { error: "apartmentSlug (ou amount) requis" },
      { status: 400 }
    );
  }
  if (!body.fullName || !body.email || !body.phone) {
    return NextResponse.json(
      { error: "Nom, email et téléphone requis" },
      { status: 400 }
    );
  }

  const nights = diffNights(body.checkIn, body.checkOut);
  const amount = body.amount ?? (apt ? apt.price * nights : 0);
  if (!amount || amount <= 0) {
    return NextResponse.json({ error: "Montant invalide" }, { status: 400 });
  }

  // Verify no overlap with blocked nights
  if (apt && body.checkIn && body.checkOut && apt.unavailable?.length) {
    const start = new Date(body.checkIn);
    const end = new Date(body.checkOut);
    const cur = new Date(start);
    while (cur < end) {
      const s = cur.toISOString().slice(0, 10);
      for (const r of apt.unavailable) {
        if (s >= r.from && s <= r.to) {
          return NextResponse.json(
            { error: "Un ou plusieurs jours sélectionnés ne sont plus disponibles." },
            { status: 409 }
          );
        }
      }
      cur.setDate(cur.getDate() + 1);
    }
  }

  const orderId = `FABI-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const origin = new URL(req.url).origin;

  try {
    const payment = await initPayment({
      amount,
      orderId,
      description: apt
        ? `Réservation ${apt.name} · ${nights} nuit${nights > 1 ? "s" : ""} · ${body.fullName}`
        : `Paiement FABI · ${body.fullName}`,
      callBackUrl: `${origin}/api/samirpay/webhook`,
      successUrl: `${origin}/paiement/succes?order=${orderId}`,
      errorUrl: `${origin}/paiement/echec?order=${orderId}`,
      telephone: body.phone.replace(/\D/g, "").slice(-9),
    });

    // TODO (optional): persist { orderId, apartmentSlug, email, phone, amount, transactionId } to a DB
    // so the webhook can mark the booking paid and send confirmation emails.

    return NextResponse.json({
      ok: true,
      orderId,
      transactionId: payment.transaction.id,
      amount,
      nights,
      redirectUrl: payment.urlTransaction,
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Erreur paiement";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}

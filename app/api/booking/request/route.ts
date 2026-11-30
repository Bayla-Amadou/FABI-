import { NextResponse } from "next/server";
import { findApartment, formatXOF } from "@/lib/apartments";
import { sendEmail } from "@/lib/email";
import { site } from "@/lib/site";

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
};

function diffNights(a?: string, b?: string): number {
  if (!a || !b) return 0;
  const n = Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86400000);
  return n > 0 ? n : 0;
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body.fullName || !body.email || !body.phone) {
    return NextResponse.json({ error: "Nom, email et téléphone requis" }, { status: 400 });
  }
  if (!body.checkIn || !body.checkOut) {
    return NextResponse.json({ error: "Dates de séjour requises" }, { status: 400 });
  }

  const apt = body.apartmentSlug ? findApartment(body.apartmentSlug) : undefined;
  if (!apt) {
    return NextResponse.json({ error: "Appartement introuvable" }, { status: 400 });
  }

  const nights = diffNights(body.checkIn, body.checkOut);
  if (nights <= 0) {
    return NextResponse.json({ error: "Dates invalides" }, { status: 400 });
  }

  // Server-side availability check against the apartment's blocked ranges
  if (apt.unavailable?.length) {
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

  const stay = apt.price * nights;
  const cleaning = apt.cleaningFee ?? 0;
  const service = Math.round(stay * 0.05);
  const total = stay + cleaning + service;

  const orderId = `FABI-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const origin = new URL(req.url).origin;

  // Pre-filled payment link that FABI will forward to the client once validated.
  const payUrl = new URL(`${origin}/pay`);
  payUrl.searchParams.set("order", orderId);
  payUrl.searchParams.set("apt", apt.slug);
  payUrl.searchParams.set("checkIn", body.checkIn);
  payUrl.searchParams.set("checkOut", body.checkOut);
  payUrl.searchParams.set("guests", String(body.guests ?? 2));
  payUrl.searchParams.set("amount", String(total));
  payUrl.searchParams.set("name", body.fullName);
  payUrl.searchParams.set("email", body.email);
  payUrl.searchParams.set("phone", body.phone);

  const adminEmail = process.env.BOOKING_ADMIN_EMAIL || site.email;

  // Email to FABI team
  await sendEmail({
    to: adminEmail,
    replyTo: body.email,
    subject: `[FABI] Nouvelle demande — ${apt.name} · ${body.fullName}`,
    html: `
<h2>Nouvelle demande de réservation</h2>
<p><strong>Référence :</strong> ${orderId}</p>
<h3>Client</h3>
<ul>
  <li><strong>Nom :</strong> ${esc(body.fullName)}</li>
  <li><strong>Email :</strong> <a href="mailto:${esc(body.email)}">${esc(body.email)}</a></li>
  <li><strong>Téléphone :</strong> <a href="tel:${esc(body.phone)}">${esc(body.phone)}</a></li>
  <li><strong>WhatsApp :</strong> <a href="https://wa.me/${body.phone.replace(/\D/g, "")}">Ouvrir WhatsApp</a></li>
</ul>
<h3>Séjour</h3>
<ul>
  <li><strong>Appartement :</strong> ${esc(apt.name)} — ${esc(apt.neighborhood)}, ${esc(apt.city)}</li>
  <li><strong>Arrivée :</strong> ${esc(body.checkIn)} (dès ${apt.checkInTime ?? "15:00"})</li>
  <li><strong>Départ :</strong> ${esc(body.checkOut)} (avant ${apt.checkOutTime ?? "11:00"})</li>
  <li><strong>Nuits :</strong> ${nights}</li>
  <li><strong>Voyageurs :</strong> ${body.guests ?? 2}</li>
</ul>
<h3>Montant</h3>
<ul>
  <li>${formatXOF(apt.price)} × ${nights} nuit${nights > 1 ? "s" : ""} = <strong>${formatXOF(stay)}</strong></li>
  ${cleaning > 0 ? `<li>Frais de ménage : ${formatXOF(cleaning)}</li>` : ""}
  <li>Frais de service (5%) : ${formatXOF(service)}</li>
  <li style="font-size:1.1em"><strong>TOTAL : ${formatXOF(total)}</strong></li>
</ul>
${body.message ? `<h3>Message du client</h3><blockquote>${esc(body.message)}</blockquote>` : ""}
<h3>Lien de paiement (à envoyer au client après validation)</h3>
<p style="background:#f4f0e8;padding:16px;border-radius:8px;word-break:break-all">
  <a href="${payUrl.toString()}">${payUrl.toString()}</a>
</p>
<p style="color:#666;font-size:12px">Envoyez ce lien au client par email ou WhatsApp pour qu'il procède au paiement via Mobile Money.</p>
`.trim(),
  });

  // Acknowledgement email to the client
  await sendEmail({
    to: body.email,
    subject: `Votre demande de réservation — ${apt.name}`,
    html: `
<p>Bonjour ${esc(body.fullName.split(" ")[0])},</p>
<p>Nous avons bien reçu votre demande de réservation pour <strong>${esc(apt.name)}</strong> du <strong>${esc(body.checkIn)}</strong> au <strong>${esc(body.checkOut)}</strong> (${nights} nuit${nights > 1 ? "s" : ""}).</p>
<p>Notre équipe examine votre demande et vous recontacte dans les 24 heures avec un lien de paiement pour finaliser votre séjour.</p>
<p>Référence : <strong>${orderId}</strong></p>
<p>À très bientôt,<br/>L'équipe FABI Conciergerie</p>
<hr/>
<p style="color:#888;font-size:12px">${esc(site.phone)} · ${esc(site.email)}</p>
`.trim(),
  });

  return NextResponse.json({ ok: true, orderId });
}

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}

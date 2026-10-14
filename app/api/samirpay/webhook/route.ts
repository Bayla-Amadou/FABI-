import { NextResponse } from "next/server";
import { getTransactionStatus, verifyWebhookSignature } from "@/lib/samirpay";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-samirpay-signature");
  const secret = process.env.SAMIRPAY_WEBHOOK_SECRET;

  const ok = await verifyWebhookSignature(signature, rawBody, secret);
  if (!ok) {
    return new NextResponse("invalid signature", { status: 401 });
  }

  // SamirPay sends application/x-www-form-urlencoded
  const data = new URLSearchParams(rawBody);
  const transactionId = data.get("transaction_id");
  const orderId = data.get("order_id");
  const status = data.get("status");

  if (!transactionId) {
    return new NextResponse("missing transaction_id", { status: 400 });
  }

  // Double-check with the status endpoint — the webhook is only a trigger.
  try {
    const check = await getTransactionStatus(transactionId);
    if (check.status !== "SUCCESS") {
      // Not actually paid — ignore for now
      return new NextResponse("ok", { status: 200 });
    }
  } catch {
    // Even if the status check fails, we return 200 to avoid retries loops.
    return new NextResponse("ok", { status: 200 });
  }

  // TODO: mark the booking (identified by orderId) as PAID in your database
  // and send a confirmation email to the client + an internal notification.
  console.log("[samirpay] payment confirmed", { transactionId, orderId, status });

  return new NextResponse("ok", { status: 200 });
}

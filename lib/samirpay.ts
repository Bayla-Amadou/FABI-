/**
 * SamirPay API client — server-side only.
 * Never import this from a Client Component ("use client").
 */

const BASE =
  process.env.SAMIRPAY_BASE_URL ?? "https://sandbox.samirpay.com/samirpays";

function headers() {
  const apiKey = process.env.SAMIRPAY_API_KEY;
  const secretKey = process.env.SAMIRPAY_SECRET_KEY;
  if (!apiKey || !secretKey) {
    throw new Error("SamirPay credentials missing (SAMIRPAY_API_KEY / SAMIRPAY_SECRET_KEY).");
  }
  return {
    "X-API-KEY": apiKey,
    "X-SECRET-KEY": secretKey,
    "Content-Type": "application/json",
  };
}

export type InitPaymentInput = {
  amount: number | string;
  orderId: string;
  description?: string;
  callBackUrl?: string;
  successUrl?: string;
  errorUrl?: string;
  telephone?: string;
  operatorName?: string;
  returnUrl?: string;
};

export type InitPaymentResponse = {
  transaction: {
    id: string;
    reference: string;
    status: string;
    amount: number;
    netAmount: number;
    fees: number;
    orderId?: string;
    description?: string;
  };
  urlTransaction: string;
  urlPartner: string | null;
};

export async function initPayment(input: InitPaymentInput): Promise<InitPaymentResponse> {
  const body = {
    amount: String(input.amount),
    orderId: input.orderId,
    currency: "XOF",
    ...(input.description && { description: input.description }),
    ...(input.callBackUrl && { callBackUrl: input.callBackUrl }),
    ...(input.successUrl && { successUrl: input.successUrl }),
    ...(input.errorUrl && { errorUrl: input.errorUrl }),
    ...(input.telephone && { telephone: input.telephone }),
    ...(input.operatorName && { operatorName: input.operatorName }),
    ...(input.returnUrl && { returnUrl: input.returnUrl }),
  };

  const res = await fetch(`${BASE}/api/tiers/initPayment`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(body),
    cache: "no-store",
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const message =
      (data && (data.message || data.errorMessage)) ||
      `Payment init failed (HTTP ${res.status})`;
    throw new Error(message);
  }
  return data as InitPaymentResponse;
}

export type DirectPaymentInput = InitPaymentInput & {
  operatorName:
    | "WAVE"
    | "WAVE_CI"
    | "ORANGE_MONEY"
    | "CREDIT_CARD"
    | "WIZALL"
    | "FREE_MONEY"
    | "KPAY";
};

export type DirectPaymentResponse = {
  success: boolean;
  data: {
    url: string | null;
    transactionId: string;
    urls: { MAXIT?: string; OM?: string } | null;
    qrCode: string | null; // base64 PNG (ORANGE_MONEY only)
    paymentMode: "REDIRECT" | "PUSH";
    instruction: string;
  };
};

/**
 * Cashin Direct — pays via the chosen operator without the SamirPay hosted
 * selector page. Returns an operator-specific response:
 *  - WAVE / WAVE_CI    → paymentMode=REDIRECT, url  (deep link / QR)
 *  - ORANGE_MONEY      → paymentMode=REDIRECT, qrCode (PNG b64) + urls
 *  - CREDIT_CARD       → paymentMode=REDIRECT, url  (hosted card page)
 *  - WIZALL/FREE/KPAY  → paymentMode=PUSH, no link (poll status)
 */
export async function initDirectPayment(input: DirectPaymentInput): Promise<DirectPaymentResponse> {
  const body: Record<string, unknown> = {
    amount: String(input.amount),
    operatorName: input.operatorName,
    currency: "XOF",
  };
  if (input.orderId) body.orderId = input.orderId;
  if (input.description) body.description = input.description;
  if (input.callBackUrl) body.callBackUrl = input.callBackUrl;
  if (input.successUrl) body.successUrl = input.successUrl;
  if (input.errorUrl) body.errorUrl = input.errorUrl;
  if (input.telephone) body.telephone = input.telephone;

  const res = await fetch(`${BASE}/api/tiers/direct/initPayment`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(body),
    cache: "no-store",
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || data?.success === false) {
    const message =
      (data && (data.errorMessage || data.message)) ||
      `Direct payment init failed (HTTP ${res.status})`;
    throw new Error(message);
  }
  return data as DirectPaymentResponse;
}

export async function getTransactionStatus(transactionId: string) {
  const res = await fetch(
    `${BASE}/api/tiers/payments/${transactionId}/status`,
    { headers: headers(), cache: "no-store" }
  );
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(`Payment status failed (HTTP ${res.status})`);
  }
  return data as { transactionId: string; status: string };
}

/**
 * Verify the (optional) HMAC signature on a SamirPay webhook.
 * Header format: `t=<unix seconds>,v1=<hex HMAC-SHA256>`
 * Signed payload: `${t}.${rawBody}` using the webhook secret.
 */
export async function verifyWebhookSignature(
  header: string | null | undefined,
  rawBody: string,
  secret: string | undefined,
  toleranceSec = 300
): Promise<boolean> {
  if (!secret) return true; // signature not activated → accept (as per doc)
  if (!header) return false;

  const parts = header.split(",").map((p) => p.trim());
  const kv = Object.fromEntries(parts.map((p) => p.split("=") as [string, string]));
  const t = Number(kv.t);
  const v1 = kv.v1;
  if (!t || !v1) return false;
  if (Math.abs(Date.now() / 1000 - t) > toleranceSec) return false;

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuf = await crypto.subtle.sign("HMAC", key, encoder.encode(`${t}.${rawBody}`));
  const expected = Array.from(new Uint8Array(sigBuf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  // constant-time compare
  if (expected.length !== v1.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ v1.charCodeAt(i);
  return diff === 0;
}

import { NextResponse } from "next/server";
import { getTransactionStatus } from "@/lib/samirpay";

export const runtime = "nodejs";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const data = await getTransactionStatus(params.id);
    return NextResponse.json(data);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Erreur SamirPay";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}

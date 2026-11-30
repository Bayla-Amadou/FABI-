/**
 * Email delivery via Resend. If RESEND_API_KEY is not set, logs the email
 * payload to stdout (visible in Vercel logs) and returns success. Lets us
 * ship without blocking on account setup; swap the env var in later.
 */

type SendInput = {
  to: string;
  subject: string;
  html: string;
  text?: string;
  from?: string;
  replyTo?: string;
};

export async function sendEmail(input: SendInput): Promise<{ ok: true; id?: string } | { ok: false; error: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = input.from ?? process.env.RESEND_FROM ?? "FABI Conciergerie <onboarding@resend.dev>";

  if (!apiKey) {
    console.log("[email:STUB]", {
      from,
      to: input.to,
      subject: input.subject,
      replyTo: input.replyTo,
      text: input.text ?? input.html.replace(/<[^>]+>/g, "").slice(0, 600),
    });
    return { ok: true };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: input.to,
        subject: input.subject,
        html: input.html,
        ...(input.text && { text: input.text }),
        ...(input.replyTo && { reply_to: input.replyTo }),
      }),
    });
    const data = (await res.json().catch(() => null)) as { id?: string; message?: string } | null;
    if (!res.ok) {
      return { ok: false, error: data?.message || `Resend HTTP ${res.status}` };
    }
    return { ok: true, id: data?.id };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "unknown" };
  }
}

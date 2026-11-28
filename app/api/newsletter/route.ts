import { NextResponse } from "next/server";
import { forwardToWebhook, isProduction } from "@/lib/server/forward";
import { isValidEmail } from "@/lib/utils";

/**
 * INTEGRATION POINT — newsletter & register-interest sign-ups.
 * Set NEWSLETTER_WEBHOOK_URL to forward each sign-up (JSON) to your email
 * platform or automation tool.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: unknown; source?: unknown; interest?: unknown } | null;
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!isValidEmail(email) || email.length > 254) {
    return NextResponse.json({ ok: false, message: "Please enter a valid email address." }, { status: 400 });
  }
  const source = typeof body?.source === "string" ? body.source.slice(0, 60) : "newsletter";
  const interest = typeof body?.interest === "string" ? body.interest.slice(0, 60) : undefined;

  const result = await forwardToWebhook(process.env.NEWSLETTER_WEBHOOK_URL, {
    type: "newsletter_signup",
    email,
    source,
    interest,
    consent: true,
    at: new Date().toISOString(),
  });

  if (result.delivered) return NextResponse.json({ ok: true, delivered: true });
  if (result.error) {
    console.error("[newsletter] webhook failed:", result.error);
    return NextResponse.json({ ok: false, message: "We could not register you just now. Please try again shortly." }, { status: 502 });
  }
  if (isProduction) {
    console.warn("[newsletter] NEWSLETTER_WEBHOOK_URL is not set — sign-up not stored.");
    return NextResponse.json({ ok: false, message: "Our correspondence list opens shortly. Please return soon." }, { status: 503 });
  }
  return NextResponse.json({ ok: true, delivered: false });
}

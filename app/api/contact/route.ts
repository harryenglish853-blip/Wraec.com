import { NextResponse } from "next/server";
import { forwardToWebhook, isProduction } from "@/lib/server/forward";
import { site } from "@/lib/site";
import { isValidEmail } from "@/lib/utils";

/**
 * INTEGRATION POINT — client services enquiries.
 * Set CONTACT_WEBHOOK_URL to forward each message (JSON) to your inbox,
 * help desk or CRM.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const str = (k: string, max: number) => (typeof body?.[k] === "string" ? (body[k] as string).trim().slice(0, max) : "");
  const name = str("name", 120);
  const email = str("email", 254).toLowerCase();
  const subject = str("subject", 40) || "general";
  const message = str("message", 4000);

  if (!name || !isValidEmail(email) || message.length < 10) {
    return NextResponse.json({ ok: false, message: "Please complete every field." }, { status: 400 });
  }

  const result = await forwardToWebhook(process.env.CONTACT_WEBHOOK_URL, {
    type: "contact_enquiry",
    name,
    email,
    subject,
    message,
    at: new Date().toISOString(),
  });

  if (result.delivered) return NextResponse.json({ ok: true, delivered: true });
  if (result.error) {
    console.error("[contact] webhook failed:", result.error);
    return NextResponse.json({ ok: false, message: `Your message could not be sent. Please write to ${site.email}.` }, { status: 502 });
  }
  if (isProduction) {
    console.warn("[contact] CONTACT_WEBHOOK_URL is not set — message not delivered.");
    return NextResponse.json({ ok: false, message: `Please write to us directly at ${site.email}.` }, { status: 503 });
  }
  return NextResponse.json({ ok: true, delivered: false });
}

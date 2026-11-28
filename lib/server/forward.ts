import "server-only";

export type ForwardResult = { delivered: boolean; error?: string };

/**
 * Forward a JSON payload to a configured webhook (Zapier, Make, Klaviyo,
 * Mailchimp, a CRM, a Slack workflow…). Returns delivered:false when the
 * webhook is not configured.
 */
export async function forwardToWebhook(url: string | undefined, payload: unknown): Promise<ForwardResult> {
  if (!url) return { delivered: false };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return { delivered: false, error: `Webhook responded ${res.status}` };
    return { delivered: true };
  } catch (e) {
    return { delivered: false, error: e instanceof Error ? e.message : "Webhook request failed" };
  }
}

/** In production an unconfigured integration is reported honestly to the visitor. */
export const isProduction = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : process.env.NODE_ENV === "production";

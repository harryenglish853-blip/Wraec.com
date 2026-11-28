import { NextResponse } from "next/server";
import { allSizes, colours, getProduct, getVariant, hasColour } from "@/lib/catalog";
import type { ColourKey, Size } from "@/lib/catalog";
import { isCurrency, markets, priceIn } from "@/lib/currency";
import { MAX_QTY } from "@/lib/store/limits";

/**
 * INTEGRATION POINT — Stripe Checkout.
 *
 * Set STRIPE_SECRET_KEY (and NEXT_PUBLIC_SITE_URL) to create real hosted
 * checkout sessions. Prices are always recalculated here from the catalogue;
 * the client only sends product references and quantities.
 */

type Line = { slug: string; colour: ColourKey; size: Size; qty: number };

const SHIPPING_COUNTRIES = ["AE", "AT", "AU", "BE", "CA", "CH", "DE", "DK", "ES", "FI", "FR", "GB", "HK", "IE", "IT", "JP", "KR", "LU", "NL", "NO", "PT", "SA", "SE", "SG", "US"];

function parse(body: unknown): { currency: keyof typeof markets; lines: Line[] } | null {
  if (!body || typeof body !== "object") return null;
  const { currency, lines } = body as { currency?: unknown; lines?: unknown };
  if (!isCurrency(currency) || !Array.isArray(lines) || lines.length === 0 || lines.length > 20) return null;
  const parsed: Line[] = [];
  for (const raw of lines) {
    const { slug, colour, size, qty } = (raw ?? {}) as Record<string, unknown>;
    if (typeof slug !== "string" || typeof colour !== "string" || typeof size !== "string") return null;
    const product = getProduct(slug);
    if (!product || !hasColour(product, colour as ColourKey) || !allSizes.includes(size as Size)) return null;
    const q = Number(qty);
    if (!Number.isInteger(q) || q < 1 || q > MAX_QTY) return null;
    parsed.push({ slug, colour: colour as ColourKey, size: size as Size, qty: q });
  }
  return { currency, lines: parsed };
}

export async function POST(request: Request) {
  const order = parse(await request.json().catch(() => null));
  if (!order) {
    return NextResponse.json({ error: "invalid_order", message: "Your bag could not be read. Please refresh and try again." }, { status: 400 });
  }

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return NextResponse.json(
      {
        error: "checkout_not_configured",
        message: "Online payment is not yet open. A client advisor can complete this order for you personally.",
      },
      { status: 503 },
    );
  }

  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(request.url).origin;
  const market = markets[order.currency];
  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("success_url", `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`);
  form.set("cancel_url", `${origin}/bag`);
  form.set("billing_address_collection", "required");
  form.set("phone_number_collection[enabled]", "true");
  SHIPPING_COUNTRIES.forEach((c, i) => form.set(`shipping_address_collection[allowed_countries][${i}]`, c));

  order.lines.forEach((line, i) => {
    const product = getProduct(line.slug)!;
    const variant = getVariant(product, line.colour);
    const unit = priceIn(product.priceEUR, order.currency) * market.minor;
    const p = `line_items[${i}]`;
    form.set(`${p}[quantity]`, String(line.qty));
    form.set(`${p}[price_data][currency]`, order.currency.toLowerCase());
    form.set(`${p}[price_data][unit_amount]`, String(Math.round(unit)));
    form.set(`${p}[price_data][product_data][name]`, `${product.name} — ${colours[line.colour].name}, ${line.size}`);
    form.set(`${p}[price_data][product_data][images][0]`, `${origin}${variant.images[0].src}`);
    form.set(`${p}[price_data][product_data][metadata][sku]`, variant.sku);
    form.set(`${p}[price_data][product_data][metadata][size]`, line.size);
  });

  try {
    const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: form,
      signal: AbortSignal.timeout(15000),
    });
    const data = (await res.json()) as { url?: string; error?: { message?: string } };
    if (!res.ok || !data.url) {
      console.error("[checkout] Stripe error", data.error?.message);
      return NextResponse.json({ error: "stripe_error", message: "Checkout could not be started. Please try again." }, { status: 502 });
    }
    return NextResponse.json({ url: data.url });
  } catch (e) {
    console.error("[checkout] request failed", e);
    return NextResponse.json({ error: "stripe_unreachable", message: "Checkout is temporarily unavailable." }, { status: 502 });
  }
}

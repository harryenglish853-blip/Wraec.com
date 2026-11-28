import { NextResponse } from "next/server";
import { allSizes, colours, getProduct, getVariant, hasColour } from "@/lib/catalog";
import type { ColourKey, Size } from "@/lib/catalog";
import { CURRENCY, toCents } from "@/lib/currency";
import { deliveryText, getShipCountry } from "@/lib/markets";
import type { ShipCountry } from "@/lib/markets";
import { MAX_QTY } from "@/lib/store/limits";

/**
 * INTEGRATION POINT — Stripe Checkout.
 *
 * Set STRIPE_SECRET_KEY (and NEXT_PUBLIC_SITE_URL) to create real hosted
 * checkout sessions. Every order is charged in US dollars, with prices
 * recalculated here from the catalogue. Each session is locked to the
 * visitor's delivery country: the shipping address must be in that country,
 * and the complimentary express delivery option carries its delivery estimate.
 *
 * Optional: STRIPE_AUTOMATIC_TAX=true turns on Stripe Tax (VAT, GST, sales
 * tax) — register for tax in each market in the Stripe dashboard first.
 * Prices are treated as tax-inclusive in Europe and tax-exclusive elsewhere.
 * Import duties outside the EU need a duty-paid (DDP) shipping or cross-border
 * provider; see README → Integrations.
 */

type Line = { slug: string; colour: ColourKey; size: Size; qty: number };
type Order = { country: ShipCountry; lines: Line[] };

function parse(body: unknown): Order | { error: string; message: string } {
  const invalid = { error: "invalid_order", message: "Your bag could not be read. Please refresh and try again." };
  if (!body || typeof body !== "object") return invalid;
  const { country: code, lines } = body as { country?: unknown; lines?: unknown };
  const country = getShipCountry(code);
  if (!country) {
    return {
      error: "unsupported_country",
      message: "We do not yet deliver to this destination. Please choose a country in North America, Europe or Asia.",
    };
  }
  if (!Array.isArray(lines) || lines.length === 0 || lines.length > 20) return invalid;
  const parsed: Line[] = [];
  for (const raw of lines) {
    const { slug, colour, size, qty } = (raw ?? {}) as Record<string, unknown>;
    if (typeof slug !== "string" || typeof colour !== "string" || typeof size !== "string") return invalid;
    const product = getProduct(slug);
    if (!product || !hasColour(product, colour as ColourKey) || !allSizes.includes(size as Size)) return invalid;
    const q = Number(qty);
    if (!Number.isInteger(q) || q < 1 || q > MAX_QTY) return invalid;
    parsed.push({ slug, colour: colour as ColourKey, size: size as Size, qty: q });
  }
  return { country, lines: parsed };
}

export async function POST(request: Request) {
  const order = parse(await request.json().catch(() => null));
  if ("error" in order) return NextResponse.json(order, { status: 400 });

  if (order.lines.some((l) => getProduct(l.slug)!.price == null)) {
    return NextResponse.json(
      {
        error: "price_not_set",
        message: "Pricing for Collection 001 is being finalised. A client advisor can reserve these pieces for you now.",
      },
      { status: 409 },
    );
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

  const { country } = order;
  const currency = CURRENCY.toLowerCase();
  const automaticTax = process.env.STRIPE_AUTOMATIC_TAX === "true";
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(request.url).origin;

  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("locale", "auto");
  form.set("success_url", `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`);
  form.set("cancel_url", `${origin}/bag`);
  form.set("billing_address_collection", "required");
  form.set("phone_number_collection[enabled]", "true");
  form.set("shipping_address_collection[allowed_countries][0]", country.code);
  form.set("metadata[delivery_country]", country.code);

  const rate = "shipping_options[0][shipping_rate_data]";
  form.set(`${rate}[type]`, "fixed_amount");
  form.set(`${rate}[fixed_amount][amount]`, "0");
  form.set(`${rate}[fixed_amount][currency]`, currency);
  form.set(`${rate}[display_name]`, `Complimentary express delivery — ${deliveryText(country)}`);
  form.set(`${rate}[delivery_estimate][minimum][unit]`, "business_day");
  form.set(`${rate}[delivery_estimate][minimum][value]`, String(country.delivery[0]));
  form.set(`${rate}[delivery_estimate][maximum][unit]`, "business_day");
  form.set(`${rate}[delivery_estimate][maximum][value]`, String(country.delivery[1]));

  if (automaticTax) {
    form.set("automatic_tax[enabled]", "true");
    form.set(`${rate}[tax_behavior]`, country.region === "europe" ? "inclusive" : "exclusive");
  }

  order.lines.forEach((line, i) => {
    const product = getProduct(line.slug)!;
    const variant = getVariant(product, line.colour);

    const p = `line_items[${i}]`;
    form.set(`${p}[quantity]`, String(line.qty));
    form.set(`${p}[price_data][currency]`, currency);
    form.set(`${p}[price_data][unit_amount]`, String(toCents(product.price!)));
    form.set(`${p}[price_data][product_data][name]`, `${product.name} — ${colours[line.colour].name}, ${line.size}`);
    form.set(`${p}[price_data][product_data][images][0]`, `${origin}${variant.images[0].src}`);
    form.set(`${p}[price_data][product_data][metadata][sku]`, variant.sku);
    form.set(`${p}[price_data][product_data][metadata][size]`, line.size);
    if (automaticTax) form.set(`${p}[price_data][tax_behavior]`, country.region === "europe" ? "inclusive" : "exclusive");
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

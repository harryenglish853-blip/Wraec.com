"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { TLink } from "@/components/ui/TLink";
import { colours } from "@/lib/catalog";
import { useCart, useCurrency, useShipTo } from "@/lib/store/shop";

type State = { status: "idle" } | { status: "loading" } | { status: "unavailable"; message: string } | { status: "error"; message: string };

/**
 * Sends the bag to /api/checkout, which creates a Stripe Checkout session
 * when STRIPE_SECRET_KEY is configured. Without it, the visitor is offered
 * a concierge order request instead — nothing pretends to take payment.
 */
export function CheckoutButton({ className }: { className?: string }) {
  const cart = useCart();
  const { currency } = useCurrency();
  const { country } = useShipTo();
  const [state, setState] = useState<State>({ status: "idle" });

  const orderSummary = cart.lines
    .map((l) => `${l.qty} × ${l.product.name} — ${colours[l.colour].name}, size ${l.size}`)
    .join("\n");

  async function checkout() {
    setState({ status: "loading" });
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          country: country.code,
          currency,
          lines: cart.lines.map(({ slug, colour, size, qty }) => ({ slug, colour, size, qty })),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string; message?: string };
      if (res.ok && data.url) {
        window.location.assign(data.url);
        return;
      }
      if (data.error === "checkout_not_configured") {
        setState({ status: "unavailable", message: data.message ?? "Online checkout is not yet available." });
        return;
      }
      setState({ status: "error", message: data.message ?? "We could not begin checkout. Please try again." });
    } catch {
      setState({ status: "error", message: "We could not reach the checkout. Please check your connection." });
    }
  }

  return (
    <div className={className}>
      <Button className="w-full" onClick={checkout} disabled={!cart.lines.length || state.status === "loading"}>
        {state.status === "loading" ? "Preparing checkout…" : "Proceed to Checkout"}
      </Button>
      <div aria-live="polite">
        {state.status === "unavailable" && (
          <div className="mt-4 border border-ink/15 p-4 text-[0.8125rem] leading-relaxed text-graphite">
            <p>{state.message}</p>
            <TLink
              href={`/contact?subject=order&message=${encodeURIComponent(`I would like to order:\n${orderSummary}\nDeliver to: ${country.name} (${currency})`)}`}
              className="eyebrow link-static mt-3 inline-block text-ink"
            >
              Place this order with a Client Advisor
            </TLink>
          </div>
        )}
        {state.status === "error" && <p className="mt-4 text-[0.8125rem] text-[#8a2f22]">{state.message}</p>}
      </div>
    </div>
  );
}

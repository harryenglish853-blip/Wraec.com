"use client";

import { useEffect } from "react";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { site } from "@/lib/site";
import { useCart } from "@/lib/store/shop";

/** Shown when Stripe Checkout redirects back after a successful payment. */
export function OrderConfirmation() {
  const { clear } = useCart();
  useEffect(() => {
    // Only a real Stripe redirect (which carries a session id) empties the bag.
    if (new URLSearchParams(window.location.search).has("session_id")) clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="gutter mx-auto max-w-3xl text-center">
      <Reveal>
        <span className="font-serif text-7xl font-light text-gold">Æ</span>
      </Reveal>
      <RevealText as="h1" text="Thank you." className="display mt-10 text-[clamp(3.5rem,8vw,7rem)]" />
      <Reveal delay={0.25}>
        <p className="mx-auto mt-8 max-w-md text-[0.9375rem] leading-relaxed text-graphite">
          Your order has been received. A confirmation is on its way to your inbox, and the atelier will prepare your
          pieces with care. For any question, write to{" "}
          <a href={`mailto:${site.email}`} className="underline underline-offset-2">
            {site.email}
          </a>
          .
        </p>
        <LinkButton href="/" className="mt-12">
          Return to the House
        </LinkButton>
      </Reveal>
    </div>
  );
}

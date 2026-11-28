"use client";

import { LinkButton } from "@/components/ui/Button";
import { CountrySelect } from "@/components/ui/CountrySelect";
import { Price } from "@/components/ui/Price";
import { TLink } from "@/components/ui/TLink";
import { colourList, inWords, products } from "@/lib/catalog";
import { useHydrated } from "@/lib/store/persistent";
import { deliveryText, dutiesText } from "@/lib/markets";
import { useCart, useShipTo } from "@/lib/store/shop";
import { BagLine } from "./BagLine";
import { CheckoutButton } from "./CheckoutButton";

export function BagView() {
  const cart = useCart();
  const { country } = useShipTo();
  const hydrated = useHydrated();

  if (!hydrated) return <div className="min-h-[40vh]" aria-busy="true" />;

  if (!cart.lines.length) {
    return (
      <div className="py-10">
        <p className="font-serif text-3xl">Your bag is empty.</p>
        <p className="mt-4 max-w-md text-[0.9375rem] text-graphite">Begin with Collection 001 — {inWords(products.length)} pieces in {colourList()}.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <LinkButton href="/collections/ready-to-wear">Discover the Collection</LinkButton>
          <LinkButton href="/wishlist" variant="outline-dark">
            View Wishlist
          </LinkButton>
        </div>
      </div>
    );
  }

  const subtotal = cart.subtotal;

  return (
    <div className="grid gap-16 lg:grid-cols-12 lg:gap-x-8">
      <ul className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-7">
        {cart.lines.map((line) => (
          <li key={line.id}>
            <BagLine line={line} large />
          </li>
        ))}
      </ul>
      <aside className="lg:col-span-4 lg:col-start-9" aria-label="Order summary">
        <div className="bg-parchment p-6 md:p-10 lg:sticky lg:top-28">
          <h2 className="eyebrow">Order summary</h2>
          <dl className="mt-8 space-y-4 text-[0.875rem]">
            <div className="flex justify-between">
              <dt className="text-graphite">
                {cart.count} {cart.count === 1 ? "piece" : "pieces"}
              </dt>
              <dd>{subtotal != null ? <Price usd={subtotal} /> : null}</dd>
            </div>
            <div className="flex justify-between gap-6">
              <dt className="text-graphite">Express delivery to {country.name}</dt>
              <dd className="shrink-0">Complimentary</dd>
            </div>
            <div className="flex justify-between gap-6">
              <dt className="text-graphite">Arrives in</dt>
              <dd className="shrink-0">{deliveryText(country)}</dd>
            </div>
            <div className="flex justify-between gap-6">
              <dt className="text-graphite">Duties & taxes</dt>
              <dd className="text-right text-graphite">{country.eu ? "VAT included" : "Settled at checkout"}</dd>
            </div>
            {subtotal != null && (
              <div className="flex items-baseline justify-between border-t border-ink/15 pt-5">
                <dt className="eyebrow">Total</dt>
                <dd className="font-serif text-3xl">
                  <Price usd={subtotal} code />
                </dd>
              </div>
            )}
          </dl>
          <CheckoutButton className="mt-8" />
          <CountrySelect className="mt-8 max-w-full text-ink" label="Delivering to" />
          <p className="mt-4 text-[0.75rem] leading-relaxed text-graphite">All prices are in US dollars and charged in USD.</p>
          <p className="mt-4 text-[0.75rem] leading-relaxed text-graphite">{dutiesText(country)}</p>
          <p className="mt-3 text-[0.75rem] leading-relaxed text-graphite">
            Complimentary returns within 30 days.{" "}
            <TLink href="/client-services/shipping-returns" className="underline underline-offset-2">
              Shipping & Returns
            </TLink>
          </p>
        </div>
      </aside>
    </div>
  );
}

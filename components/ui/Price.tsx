"use client";

import { formatMoney, formatPrice } from "@/lib/currency";
import { useCurrency } from "@/lib/store/shop";

/** Renders a EUR base price in the visitor's selected market currency. */
export function Price({ eur, className }: { eur: number; className?: string }) {
  const { currency } = useCurrency();
  return (
    <span className={className} data-currency={currency}>
      {formatPrice(eur, currency)}
    </span>
  );
}

export function Money({ amount, className }: { amount: number; className?: string }) {
  const { currency } = useCurrency();
  return <span className={className}>{formatMoney(amount, currency)}</span>;
}

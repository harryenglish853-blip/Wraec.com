/**
 * Every order is priced and charged in US dollars, whatever the delivery
 * country. Customers outside the United States see USD prices and pay in USD;
 * their card issuer handles any conversion.
 */
export const CURRENCY = "USD" as const;
export type CurrencyCode = typeof CURRENCY;

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: CURRENCY, maximumFractionDigits: 0, minimumFractionDigits: 0 });

/** "$650" */
export function formatPrice(amount: number): string {
  return usd.format(amount);
}

/** Stripe takes integer amounts in cents. */
export function toCents(amount: number): number {
  return Math.round(amount * 100);
}

export const currencyCodes = ["EUR", "USD", "GBP", "CHF", "JPY", "AED"] as const;
export type CurrencyCode = (typeof currencyCodes)[number];

type Market = {
  code: CurrencyCode;
  label: string;
  region: string;
  locale: string;
  /** Indicative multiplier from the EUR base price. */
  rate: number;
  /** Market prices are rounded to this increment, as luxury price lists are. */
  step: number;
  /** Minor units per major unit (Stripe needs integer amounts). */
  minor: number;
};

/**
 * Indicative market pricing derived from the EUR base price.
 * In production, set prices per market explicitly (or sync them from your
 * commerce backend) rather than relying on these multipliers.
 */
export const markets: Record<CurrencyCode, Market> = {
  EUR: { code: "EUR", label: "Euro", region: "Europe", locale: "en-IE", rate: 1, step: 5, minor: 100 },
  USD: { code: "USD", label: "US Dollar", region: "United States", locale: "en-US", rate: 1.1, step: 5, minor: 100 },
  GBP: { code: "GBP", label: "Pound Sterling", region: "United Kingdom", locale: "en-GB", rate: 0.87, step: 5, minor: 100 },
  CHF: { code: "CHF", label: "Swiss Franc", region: "Switzerland", locale: "de-CH", rate: 0.96, step: 5, minor: 100 },
  JPY: { code: "JPY", label: "Japanese Yen", region: "Japan", locale: "ja-JP", rate: 168, step: 1000, minor: 1 },
  AED: { code: "AED", label: "UAE Dirham", region: "United Arab Emirates", locale: "en-AE", rate: 4.05, step: 50, minor: 100 },
};

export const DEFAULT_CURRENCY: CurrencyCode = "EUR";

export function isCurrency(value: unknown): value is CurrencyCode {
  return typeof value === "string" && (currencyCodes as readonly string[]).includes(value);
}

export function priceIn(eur: number, code: CurrencyCode): number {
  const m = markets[code];
  return Math.round((eur * m.rate) / m.step) * m.step;
}

const formatters = new Map<CurrencyCode, Intl.NumberFormat>();

export function formatMoney(amount: number, code: CurrencyCode): string {
  let f = formatters.get(code);
  if (!f) {
    f = new Intl.NumberFormat(markets[code].locale, {
      style: "currency",
      currency: code,
      currencyDisplay: "narrowSymbol",
      maximumFractionDigits: 0,
      minimumFractionDigits: 0,
    });
    formatters.set(code, f);
  }
  return f.format(amount);
}

export function formatPrice(eur: number, code: CurrencyCode): string {
  return formatMoney(priceIn(eur, code), code);
}

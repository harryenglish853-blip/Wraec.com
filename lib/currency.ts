export const currencyCodes = ["EUR", "USD", "CAD", "GBP", "CHF", "JPY", "KRW", "CNY", "HKD", "SGD", "AED"] as const;
export type CurrencyCode = (typeof currencyCodes)[number];

type CurrencyInfo = {
  code: CurrencyCode;
  label: string;
  /** Prefix shown before the amount. Unambiguous for every market (C$, HK$, S$, CN¥…). */
  symbol: string;
  /** Indicative multiplier from the EUR base price. */
  rate: number;
  /** Market prices are rounded to this increment, as luxury price lists are. */
  step: number;
  /** Minor units per major unit (Stripe needs integer amounts; JPY and KRW have none). */
  minor: number;
};

/**
 * Indicative market pricing derived from the EUR base price.
 * Before launch, set prices per market explicitly (or sync them from your
 * commerce backend) rather than relying on these multipliers.
 */
export const currencies: Record<CurrencyCode, CurrencyInfo> = {
  EUR: { code: "EUR", label: "Euro", symbol: "€", rate: 1, step: 5, minor: 100 },
  USD: { code: "USD", label: "US Dollar", symbol: "$", rate: 1.1, step: 5, minor: 100 },
  CAD: { code: "CAD", label: "Canadian Dollar", symbol: "C$", rate: 1.52, step: 10, minor: 100 },
  GBP: { code: "GBP", label: "Pound Sterling", symbol: "£", rate: 0.87, step: 5, minor: 100 },
  CHF: { code: "CHF", label: "Swiss Franc", symbol: "CHF ", rate: 0.96, step: 10, minor: 100 },
  JPY: { code: "JPY", label: "Japanese Yen", symbol: "¥", rate: 168, step: 1000, minor: 1 },
  KRW: { code: "KRW", label: "South Korean Won", symbol: "₩", rate: 1550, step: 10000, minor: 1 },
  CNY: { code: "CNY", label: "Chinese Yuan", symbol: "CN¥", rate: 7.9, step: 100, minor: 100 },
  HKD: { code: "HKD", label: "Hong Kong Dollar", symbol: "HK$", rate: 8.6, step: 100, minor: 100 },
  SGD: { code: "SGD", label: "Singapore Dollar", symbol: "S$", rate: 1.47, step: 10, minor: 100 },
  AED: { code: "AED", label: "UAE Dirham", symbol: "AED ", rate: 4.05, step: 50, minor: 100 },
};

export const DEFAULT_CURRENCY: CurrencyCode = "EUR";

export function isCurrency(value: unknown): value is CurrencyCode {
  return typeof value === "string" && (currencyCodes as readonly string[]).includes(value);
}

export function priceIn(eur: number, code: CurrencyCode): number {
  const c = currencies[code];
  return Math.round((eur * c.rate) / c.step) * c.step;
}

const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export function formatMoney(amount: number, code: CurrencyCode): string {
  return `${currencies[code].symbol}${number.format(amount)}`;
}

export function formatPrice(eur: number, code: CurrencyCode): string {
  return formatMoney(priceIn(eur, code), code);
}

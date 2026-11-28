import type { CurrencyCode } from "./currency";

/**
 * Where the house delivers: the United States, Canada, Europe and Asia.
 *
 * Each destination prices in its own currency and has its own delivery
 * estimate. This one list drives the "Ship to" selector, prices, the
 * Shipping & Returns page and the countries Stripe Checkout accepts.
 *
 * Not served: Russia and Belarus (EU restrictions on exporting luxury goods),
 * and destinations under comprehensive sanctions. Add a country here to open
 * it — nothing else needs to change.
 *
 * Delivery estimates and duty notes are drafts: confirm them with your
 * carrier and customs / tax set-up before launch (see README → Integrations).
 */

export type RegionKey = "north-america" | "europe" | "asia";

export type ShipCountry = {
  code: string;
  name: string;
  region: RegionKey;
  currency: CurrencyCode;
  /** Business days, after dispatch. */
  delivery: [number, number];
  /** Inside the EU customs union: prices include VAT and no duties apply. */
  eu?: boolean;
};

export const regions: Record<RegionKey, { name: string; summary: string }> = {
  "north-america": { name: "North America", summary: "United States and Canada" },
  europe: { name: "Europe", summary: "The European Union, the United Kingdom, Switzerland, Norway and Iceland" },
  asia: { name: "Asia", summary: "East, South-East and South Asia, and the Gulf" },
};

const eu = (code: string, name: string): ShipCountry => ({ code, name, region: "europe", currency: "EUR", delivery: [2, 4], eu: true });
const asia = (code: string, name: string, currency: CurrencyCode, delivery: [number, number] = [4, 7]): ShipCountry => ({
  code,
  name,
  region: "asia",
  currency,
  delivery,
});

export const countries: ShipCountry[] = [
  // North America
  { code: "US", name: "United States", region: "north-america", currency: "USD", delivery: [3, 5] },
  { code: "CA", name: "Canada", region: "north-america", currency: "CAD", delivery: [3, 5] },

  // Europe — European Union (and Monaco, within the EU customs territory)
  eu("AT", "Austria"),
  eu("BE", "Belgium"),
  eu("BG", "Bulgaria"),
  eu("HR", "Croatia"),
  eu("CY", "Cyprus"),
  eu("CZ", "Czechia"),
  eu("DK", "Denmark"),
  eu("EE", "Estonia"),
  eu("FI", "Finland"),
  eu("FR", "France"),
  eu("DE", "Germany"),
  eu("GR", "Greece"),
  eu("HU", "Hungary"),
  eu("IE", "Ireland"),
  eu("IT", "Italy"),
  eu("LV", "Latvia"),
  eu("LT", "Lithuania"),
  eu("LU", "Luxembourg"),
  eu("MT", "Malta"),
  eu("MC", "Monaco"),
  eu("NL", "Netherlands"),
  eu("PL", "Poland"),
  eu("PT", "Portugal"),
  eu("RO", "Romania"),
  eu("SK", "Slovakia"),
  eu("SI", "Slovenia"),
  eu("ES", "Spain"),
  eu("SE", "Sweden"),
  // Europe — outside the EU
  { code: "GB", name: "United Kingdom", region: "europe", currency: "GBP", delivery: [3, 5] },
  { code: "CH", name: "Switzerland", region: "europe", currency: "CHF", delivery: [3, 5] },
  { code: "LI", name: "Liechtenstein", region: "europe", currency: "CHF", delivery: [3, 5] },
  { code: "NO", name: "Norway", region: "europe", currency: "EUR", delivery: [3, 5] },
  { code: "IS", name: "Iceland", region: "europe", currency: "EUR", delivery: [4, 6] },

  // Asia
  asia("JP", "Japan", "JPY", [3, 5]),
  asia("KR", "South Korea", "KRW", [3, 5]),
  asia("CN", "China (Mainland)", "CNY", [4, 7]),
  asia("HK", "Hong Kong SAR", "HKD", [3, 5]),
  asia("MO", "Macao SAR", "HKD", [3, 6]),
  asia("TW", "Taiwan", "USD", [3, 6]),
  asia("SG", "Singapore", "SGD", [3, 5]),
  asia("MY", "Malaysia", "USD"),
  asia("TH", "Thailand", "USD"),
  asia("ID", "Indonesia", "USD"),
  asia("PH", "Philippines", "USD"),
  asia("VN", "Vietnam", "USD"),
  asia("IN", "India", "USD"),
  asia("AE", "United Arab Emirates", "AED", [3, 5]),
  asia("SA", "Saudi Arabia", "USD", [4, 6]),
  asia("QA", "Qatar", "USD", [4, 6]),
  asia("KW", "Kuwait", "USD", [4, 6]),
  asia("BH", "Bahrain", "USD", [4, 6]),
  asia("OM", "Oman", "USD", [4, 6]),
  asia("IL", "Israel", "USD", [4, 6]),
];

export const DEFAULT_COUNTRY = "FR";
export const COUNTRY_COOKIE = "wraec-country";

const byCode = new Map(countries.map((c) => [c.code, c]));

export function getShipCountry(code: unknown): ShipCountry | undefined {
  return typeof code === "string" ? byCode.get(code.toUpperCase()) : undefined;
}

export function isShippable(code: unknown): code is string {
  return Boolean(getShipCountry(code));
}

export function countriesByRegion(): { region: RegionKey; name: string; countries: ShipCountry[] }[] {
  return (Object.keys(regions) as RegionKey[]).map((key) => ({
    region: key,
    name: regions[key].name,
    countries: countries.filter((c) => c.region === key).sort((a, b) => a.name.localeCompare(b.name)),
  }));
}

export function deliveryText(c: ShipCountry): string {
  return `${c.delivery[0]}–${c.delivery[1]} business days`;
}

export function dutiesText(c: ShipCountry): string {
  if (c.eu) return "Prices include VAT. No customs duties within the EU.";
  return "Duties and import taxes are settled at checkout, so nothing is due on delivery.";
}

/** Best guess at the visitor's country: geo cookie (set at the edge), then browser languages. */
export function detectCountry(cookie: string, languages: readonly string[]): string | undefined {
  const fromCookie = cookie.match(new RegExp(`(?:^|;\\s*)${COUNTRY_COOKIE}=([A-Za-z]{2})`))?.[1];
  if (isShippable(fromCookie)) return fromCookie.toUpperCase();
  for (const lang of languages) {
    const region = lang.split("-")[1];
    if (region && isShippable(region)) return region.toUpperCase();
  }
  return undefined;
}

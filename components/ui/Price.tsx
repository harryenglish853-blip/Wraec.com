import { formatPrice } from "@/lib/currency";

/** A price in US dollars. `code` appends "USD" where clarity matters (product, totals). */
export function Price({ usd, className, code }: { usd: number; className?: string; code?: boolean }) {
  return (
    <span className={className} data-currency="USD">
      {formatPrice(usd)}
      {code ? <span className="ml-1.5 text-[0.7em] tracking-[0.18em] opacity-60">USD</span> : null}
    </span>
  );
}

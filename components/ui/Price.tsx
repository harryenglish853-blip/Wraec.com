import { formatPrice } from "@/lib/currency";

/** A price in US dollars; renders nothing until the piece is priced. `code` appends "USD" (product, totals). */
export function Price({ usd, className, code }: { usd?: number | null; className?: string; code?: boolean }) {
  if (usd == null) return null;
  return (
    <span className={className} data-currency="USD">
      {formatPrice(usd)}
      {code ? <span className="ml-1.5 text-[0.7em] tracking-[0.18em] opacity-60">USD</span> : null}
    </span>
  );
}

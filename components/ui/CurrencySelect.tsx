"use client";

import { ChevronDown } from "lucide-react";
import { useId } from "react";
import { currencyCodes, markets } from "@/lib/currency";
import type { CurrencyCode } from "@/lib/currency";
import { useCurrency } from "@/lib/store/shop";
import { cn } from "@/lib/utils";

export function CurrencySelect({ className, label = "Currency", stacked }: { className?: string; label?: string; stacked?: boolean }) {
  const { currency, setCurrency } = useCurrency();
  const id = useId();
  return (
    <div className={cn("relative", stacked ? "flex flex-col items-start gap-2" : "inline-flex items-center gap-3", className)}>
      <label htmlFor={id} className="eyebrow whitespace-nowrap opacity-60">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={currency}
          onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
          className="eyebrow appearance-none border-b border-current/30 bg-transparent py-1.5 pr-6 pl-0 text-current focus:border-current focus:outline-none"
        >
          {currencyCodes.map((c) => (
            <option key={c} value={c} className="bg-ivory text-ink">
              {markets[c].region} — {c}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-0 size-3 -translate-y-1/2" strokeWidth={1.25} />
      </div>
    </div>
  );
}

"use client";

import { ChevronDown } from "lucide-react";
import { useId } from "react";
import { currencies } from "@/lib/currency";
import { countriesByRegion } from "@/lib/markets";
import { useHydrated } from "@/lib/store/persistent";
import { useShipTo } from "@/lib/store/shop";
import { cn } from "@/lib/utils";

const groups = countriesByRegion();

/** "Ship to" — the delivery country, which also sets the currency. */
export function CountrySelect({ className, label = "Ship to", stacked }: { className?: string; label?: string; stacked?: boolean }) {
  const { country, setCountry } = useShipTo();
  const hydrated = useHydrated();
  const id = useId();
  return (
    <div className={cn("relative", stacked ? "flex flex-col items-start gap-2" : "inline-flex items-center gap-3", className)}>
      <label htmlFor={id} className="eyebrow whitespace-nowrap opacity-60">
        {label}
      </label>
      <div className="relative max-w-full">
        <select
          id={id}
          value={country.code}
          onChange={(e) => setCountry(e.target.value)}
          className={cn(
            "eyebrow max-w-full appearance-none truncate border-b border-current/30 bg-transparent py-1.5 pr-6 pl-0 text-current focus:border-current focus:outline-none",
            !hydrated && "opacity-0",
          )}
        >
          {groups.map((g) => (
            <optgroup key={g.region} label={g.name} className="bg-ivory text-ink">
              {g.countries.map((c) => (
                <option key={c.code} value={c.code} className="bg-ivory text-ink">
                  {c.name} — {currencies[c.currency].code}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-0 size-3 -translate-y-1/2" strokeWidth={1.25} />
      </div>
    </div>
  );
}

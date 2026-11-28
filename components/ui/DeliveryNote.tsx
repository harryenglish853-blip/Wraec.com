"use client";

import { deliveryText } from "@/lib/markets";
import { useHydrated } from "@/lib/store/persistent";
import { useShipTo } from "@/lib/store/shop";
import { cn } from "@/lib/utils";

/** "Complimentary express delivery to Canada in 3–5 business days." */
export function DeliveryNote({ className }: { className?: string }) {
  const { country } = useShipTo();
  const hydrated = useHydrated();
  return (
    <p className={cn("transition-opacity duration-500", !hydrated && "opacity-0", className)}>
      Complimentary express delivery to {country.name} in {deliveryText(country)}, with complimentary returns.
    </p>
  );
}

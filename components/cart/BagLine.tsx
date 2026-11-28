"use client";

import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import { Price } from "@/components/ui/Price";
import { TLink } from "@/components/ui/TLink";
import { colours, productHref } from "@/lib/catalog";
import { MAX_QTY, useCart } from "@/lib/store/shop";
import type { ResolvedLine } from "@/lib/store/shop";
import { cn } from "@/lib/utils";

export function BagLine({ line, large }: { line: ResolvedLine; large?: boolean }) {
  const cart = useCart();
  const href = productHref(line.product, line.colour);
  return (
    <div className={cn("flex gap-5", large ? "py-8" : "py-6")}>
      <TLink href={href} className={cn("relative shrink-0 overflow-hidden bg-studio", large ? "h-40 w-32 md:h-52 md:w-44" : "h-32 w-24")}>
        <Image src={line.image.src} alt={line.image.alt} fill sizes={large ? "176px" : "96px"} className="object-cover" />
      </TLink>
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <TLink href={href} className={cn("font-serif leading-tight link-draw", large ? "text-2xl" : "text-lg")}>
              {line.product.name}
            </TLink>
            <p className="mt-1.5 text-[0.8125rem] text-graphite">
              {colours[line.colour].name} · Size {line.size}
            </p>
          </div>
          <Price usd={line.product.price == null ? null : line.product.price * line.qty} className="shrink-0 text-[0.8125rem]" />
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center border border-ink/15" role="group" aria-label={`Quantity of ${line.product.name}`}>
            <button
              type="button"
              className="grid size-9 place-items-center transition-colors hover:bg-ink/5"
              onClick={() => cart.setQty(line.id, line.qty - 1)}
              aria-label="Decrease quantity"
            >
              <Minus className="size-3" strokeWidth={1.25} />
            </button>
            <span className="w-8 text-center text-[0.8125rem] tabular-nums" aria-live="polite">
              {line.qty}
            </span>
            <button
              type="button"
              className="grid size-9 place-items-center transition-colors hover:bg-ink/5 disabled:opacity-30"
              onClick={() => cart.setQty(line.id, line.qty + 1)}
              disabled={line.qty >= MAX_QTY}
              aria-label="Increase quantity"
            >
              <Plus className="size-3" strokeWidth={1.25} />
            </button>
          </div>
          <button type="button" onClick={() => cart.remove(line.id)} className="label-sm link-static text-graphite">
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

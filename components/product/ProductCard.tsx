"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { colours, getVariant, hasColour, lines, productHref } from "@/lib/catalog";
import type { ColourKey, Product } from "@/lib/catalog";
import { cn, EASE_LUXE } from "@/lib/utils";
import { Price } from "@/components/ui/Price";
import { TLink } from "@/components/ui/TLink";
import { WishlistButton } from "@/components/ui/WishlistButton";

type Props = {
  product: Product;
  preferredColour?: ColourKey;
  sizes?: string;
  className?: string;
  index?: number;
  compact?: boolean;
  onNavigate?: () => void;
};

export function ProductCard({
  product,
  preferredColour,
  sizes = "(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw",
  className,
  index = 0,
  compact,
  onNavigate,
}: Props) {
  const initial = preferredColour && hasColour(product, preferredColour) ? preferredColour : product.variants[0].colour;
  const [colour, setColour] = useState<ColourKey>(initial);
  const variant = getVariant(product, colour);
  const [front, detail] = variant.images;
  const href = productHref(product, colour);
  const label = `${product.name}, ${colours[colour].name}`;

  return (
    <motion.article
      className={cn("group relative", className)}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.2, delay: (index % 3) * 0.09, ease: EASE_LUXE }}
    >
      <TLink href={href} className="block" aria-label={label} onNavigate={onNavigate} tabIndex={-1}>
        <div className="relative aspect-square overflow-hidden bg-studio">
          <Image
            src={front.src}
            alt={front.alt}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-[1800ms] ease-luxe group-hover:scale-[1.035]"
          />
          <Image
            src={detail.src}
            alt=""
            aria-hidden
            fill
            sizes={sizes}
            className="scale-[1.08] object-cover opacity-0 transition-[opacity,transform] duration-[1200ms] ease-luxe group-hover:scale-100 group-hover:opacity-100"
          />
          {!compact && (
            <span className="label-sm absolute top-4 left-4 text-ivory/70 md:top-5 md:left-5">{lines[product.line].name}</span>
          )}
          <span className="label-sm absolute bottom-4 left-4 translate-y-2 text-ivory opacity-0 transition-all duration-700 ease-luxe group-hover:translate-y-0 group-hover:opacity-100 md:bottom-5 md:left-5">
            Discover
          </span>
        </div>
      </TLink>
      <WishlistButton
        slug={product.slug}
        colour={colour}
        name={product.name}
        className="absolute top-3 right-3 p-1.5 text-ivory md:top-4 md:right-4"
      />
      <div className={cn("flex items-start justify-between gap-4", compact ? "mt-3" : "mt-5")}>
        <div className="min-w-0">
          <h3 className={cn("font-serif leading-tight font-normal", compact ? "text-lg" : "text-xl md:text-[1.6rem]")}>
            <TLink href={href} className="link-draw" onNavigate={onNavigate}>
              {product.name}
            </TLink>
          </h3>
          <p className="mt-1.5 text-[0.8125rem] text-graphite">
            {colours[colour].name}
            {product.variants.length > 1 ? ` · ${product.variants.length} colours` : ""}
          </p>
        </div>
        <Price eur={product.priceEUR} className="shrink-0 pt-1 text-[0.8125rem] tracking-wide" />
      </div>
      {product.variants.length > 1 && !compact && (
        <div className="mt-3 flex items-center gap-3" role="group" aria-label={`Colours for ${product.name}`}>
          {product.variants.map((v) => (
            <button
              key={v.colour}
              type="button"
              onClick={() => setColour(v.colour)}
              aria-pressed={v.colour === colour}
              aria-label={`Show ${product.name} in ${colours[v.colour].name}`}
              className={cn(
                "size-3.5 rounded-full ring-offset-2 ring-offset-ivory transition-shadow duration-500",
                v.colour === colour ? "ring-1 ring-ink" : "ring-1 ring-transparent hover:ring-ink/40",
              )}
              style={{ background: colours[v.colour].hex }}
            />
          ))}
        </div>
      )}
    </motion.article>
  );
}

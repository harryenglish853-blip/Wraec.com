"use client";

import { Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button, LinkButton } from "@/components/ui/Button";
import { Price } from "@/components/ui/Price";
import { TLink } from "@/components/ui/TLink";
import { colours, getProduct, getVariant, productHref } from "@/lib/catalog";
import type { Size } from "@/lib/catalog";
import { useHydrated } from "@/lib/store/persistent";
import { markAdded, useCart, useOverlay, useWishlist } from "@/lib/store/shop";
import type { WishItem } from "@/lib/store/shop";
import { cn } from "@/lib/utils";

function WishCard({ item }: { item: WishItem }) {
  const product = getProduct(item.slug)!;
  const img = getVariant(product, item.colour).images[0];
  const [size, setSize] = useState<Size | "">("");
  const [error, setError] = useState(false);
  const wishlist = useWishlist();
  const cart = useCart();
  const { open } = useOverlay();
  const href = productHref(product, item.colour);

  return (
    <article>
      <TLink href={href} className="group block" tabIndex={-1}>
        <div className="relative aspect-square overflow-hidden bg-studio">
          <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 31vw, 46vw" className="object-cover transition-transform duration-[1800ms] ease-luxe group-hover:scale-[1.04]" />
        </div>
      </TLink>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <TLink href={href} className="font-serif text-xl link-draw md:text-2xl">
            {product.name}
          </TLink>
          <p className="mt-1 text-[0.8125rem] text-graphite">{colours[item.colour].name}</p>
        </div>
        <Price eur={product.priceEUR} className="pt-1 text-[0.8125rem]" />
      </div>
      <div className="mt-5 flex gap-2">
        <label className="sr-only" htmlFor={`size-${item.slug}-${item.colour}`}>
          Size
        </label>
        <select
          id={`size-${item.slug}-${item.colour}`}
          value={size}
          onChange={(e) => {
            setSize(e.target.value as Size);
            setError(false);
          }}
          className={cn("label-sm h-12 flex-1 border bg-transparent px-3", error ? "border-[#8a2f22]/60" : "border-ink/15")}
        >
          <option value="">Select size</option>
          {product.sizes.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <Button
          className="min-h-12 px-5"
          aria-label={`Add ${product.name} to bag`}
          onClick={() => {
            if (!size) return setError(true);
            markAdded(cart.add(product.slug, item.colour, size));
            open("bag");
          }}
        >
          <Plus className="size-4" strokeWidth={1.25} />
        </Button>
      </div>
      {error && <p className="mt-2 text-[0.8125rem] text-[#8a2f22]">Please select a size.</p>}
      <button type="button" onClick={() => wishlist.remove(item.slug, item.colour)} className="label-sm link-static mt-4 text-graphite">
        Remove
      </button>
    </article>
  );
}

export function WishlistView() {
  const wishlist = useWishlist();
  const hydrated = useHydrated();
  const items = hydrated ? wishlist.items.filter((w) => getProduct(w.slug)) : [];

  if (!hydrated) return <div className="min-h-[40vh]" aria-busy="true" />;

  if (!items.length) {
    return (
      <div className="flex flex-col items-start py-10">
        <p className="font-serif text-3xl">Your wishlist is empty.</p>
        <p className="mt-4 max-w-md text-[0.9375rem] text-graphite">
          Save pieces with the heart as you explore the house — they will wait for you here.
        </p>
        <LinkButton href="/collections/ready-to-wear" className="mt-10">
          Explore Collection 001
        </LinkButton>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-16 sm:gap-x-5 lg:grid-cols-3 lg:gap-x-8">
      {items.map((w) => (
        <WishCard key={`${w.slug}-${w.colour}`} item={w} />
      ))}
    </div>
  );
}

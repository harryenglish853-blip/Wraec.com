"use client";

import { Heart } from "lucide-react";
import { motion } from "motion/react";
import type { ColourKey } from "@/lib/catalog";
import { useHydrated } from "@/lib/store/persistent";
import { useWishlist } from "@/lib/store/shop";
import { cn } from "@/lib/utils";

export function WishlistButton({
  slug,
  colour,
  name,
  className,
  withLabel,
}: {
  slug: string;
  colour: ColourKey;
  name: string;
  className?: string;
  withLabel?: boolean;
}) {
  const wishlist = useWishlist();
  const hydrated = useHydrated();
  const active = hydrated && wishlist.has(slug, colour);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        wishlist.toggle(slug, colour);
      }}
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
      className={cn("inline-flex items-center gap-2.5 transition-opacity hover:opacity-70", className)}
    >
      <motion.span
        key={active ? "on" : "off"}
        initial={{ scale: active ? 0.6 : 1 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 420, damping: 14 }}
        className="inline-flex"
      >
        <Heart className="size-[18px]" strokeWidth={1.1} fill={active ? "currentColor" : "none"} />
      </motion.span>
      {withLabel ? <span className="eyebrow">{active ? "Saved to Wishlist" : "Add to Wishlist"}</span> : null}
    </button>
  );
}

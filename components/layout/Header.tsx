"use client";

import { Heart, Search, ShoppingBag, User } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Wordmark } from "@/components/brand/Wordmark";
import { TLink } from "@/components/ui/TLink";
import { primaryNav } from "@/lib/site";
import { useHydrated } from "@/lib/store/persistent";
import { useCart, useOverlay, useWishlist } from "@/lib/store/shop";
import { cn, EASE_LUXE } from "@/lib/utils";

/** Routes that open on a dark, full-bleed hero — the header floats over them. */
function hasDarkHero(pathname: string) {
  return pathname === "/" || pathname === "/house" || /^\/collections\/[^/]+$/.test(pathname);
}

export function Header() {
  const pathname = usePathname();
  const { overlay, toggle, open } = useOverlay();
  const cart = useCart();
  const wishlist = useWishlist();
  const hydrated = useHydrated();
  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setAtTop(y < 40);
    if (Math.abs(y - prev) > 4) setHidden(y > prev && y > 240);
  });

  const menuOpen = overlay === "menu";
  const floating = hasDarkHero(pathname) && atTop && overlay !== "search";
  const light = floating || menuOpen;
  const bagCount = hydrated ? cart.count : 0;
  const wishCount = hydrated ? wishlist.count : 0;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color,border-color] duration-700 ease-luxe",
        light ? "text-ivory" : "text-ink",
        floating || menuOpen ? "border-b border-transparent bg-transparent" : "border-b border-ink/10 bg-ivory/92 backdrop-blur-md",
        hidden && !overlay ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <a
        href="#main"
        className="eyebrow sr-only z-50 bg-ink px-4 py-3 text-ivory focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div className="gutter relative flex h-16 items-center justify-between md:h-20">
        <div className="flex items-center gap-10">
          <button
            type="button"
            onClick={() => toggle("menu")}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            className="-ml-1 flex items-center gap-3 p-1"
          >
            <span aria-hidden className="relative block h-3 w-6">
              <span
                className={cn(
                  "absolute left-0 h-px w-6 bg-current transition-transform duration-700 ease-luxe",
                  menuOpen ? "top-1.5 rotate-45" : "top-0.5",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-px bg-current transition-all duration-700 ease-luxe",
                  menuOpen ? "top-1.5 w-6 -rotate-45" : "top-2.5 w-4",
                )}
              />
            </span>
            <span className="eyebrow hidden md:inline">{menuOpen ? "Close" : "Menu"}</span>
            <span className="sr-only md:hidden">{menuOpen ? "Close menu" : "Open menu"}</span>
          </button>
          <nav aria-label="Primary" className={cn("hidden items-center gap-8 transition-opacity duration-500 lg:flex", menuOpen && "pointer-events-none opacity-0")}>
            {primaryNav.map((item) => (
              <TLink
                key={item.href}
                href={item.href}
                className={cn("eyebrow link-draw", pathname === item.href && "bg-[length:100%_1px]")}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </TLink>
            ))}
          </nav>
        </div>

        <TLink href="/" aria-label="Wræc — home" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <Wordmark className="text-[1.05rem] md:text-[1.4rem]" />
        </TLink>

        <div className="flex items-center gap-4 md:gap-6">
          <button
            type="button"
            onClick={() => toggle("search")}
            aria-expanded={overlay === "search"}
            aria-controls="site-search"
            className="flex items-center gap-2.5 p-1"
          >
            <Search aria-hidden className="size-[18px]" strokeWidth={1.1} />
            <span className="eyebrow hidden xl:inline">Search</span>
            <span className="sr-only xl:hidden">Search</span>
          </button>
          <TLink href="/account" className="hidden p-1 md:inline-flex" aria-label="Your account">
            <User aria-hidden className="size-[18px]" strokeWidth={1.1} />
          </TLink>
          <TLink href="/wishlist" className="relative hidden p-1 md:inline-flex" aria-label={`Wishlist, ${wishCount} saved`}>
            <Heart aria-hidden className="size-[18px]" strokeWidth={1.1} />
            {wishCount > 0 && <span className="absolute -top-0.5 -right-1 size-1.5 rounded-full bg-gold" />}
          </TLink>
          <button
            type="button"
            onClick={() => open("bag")}
            aria-label={`Shopping bag, ${bagCount} ${bagCount === 1 ? "item" : "items"}`}
            className="flex items-center gap-2 p-1"
          >
            <motion.span
              key={bagCount}
              initial={bagCount ? { scale: 1.35, rotate: -8 } : false}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 12 }}
              className="inline-flex"
            >
              <ShoppingBag aria-hidden className="size-[18px]" strokeWidth={1.1} />
            </motion.span>
            <span className="relative inline-flex h-4 min-w-3 overflow-hidden text-[0.6875rem] tracking-wider tabular-nums">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={bagCount}
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.5, ease: EASE_LUXE }}
                  className="inline-block"
                >
                  {bagCount}
                </motion.span>
              </AnimatePresence>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

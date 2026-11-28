"use client";

import { useCallback, useMemo } from "react";
import { allSizes, getProduct, getVariant, hasColour } from "@/lib/catalog";
import type { ColourKey, Product, Size } from "@/lib/catalog";
import { priceIn } from "@/lib/currency";
import type { CurrencyCode } from "@/lib/currency";
import { DEFAULT_COUNTRY, detectCountry, getShipCountry, isShippable } from "@/lib/markets";
import { createStore, useStore } from "./persistent";

/* ------------------------------------------------------------------ Bag */

export type CartLine = { id: string; slug: string; colour: ColourKey; size: Size; qty: number };

import { MAX_QTY } from "./limits";

export { MAX_QTY };

function validateCart(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((l): CartLine[] => {
    if (!l || typeof l !== "object") return [];
    const { slug, colour, size, qty } = l as Record<string, unknown>;
    if (typeof slug !== "string" || typeof colour !== "string" || typeof size !== "string") return [];
    const product = getProduct(slug);
    if (!product || !hasColour(product, colour as ColourKey) || !allSizes.includes(size as Size)) return [];
    const q = Math.max(1, Math.min(MAX_QTY, Math.floor(Number(qty) || 1)));
    return [{ id: lineId(slug, colour as ColourKey, size as Size), slug, colour: colour as ColourKey, size: size as Size, qty: q }];
  });
}

export const lineId = (slug: string, colour: ColourKey, size: Size) => `${slug}:${colour}:${size}`;

const cartStore = createStore<CartLine[]>([], "wraec.bag.v1", validateCart);

export type ResolvedLine = CartLine & { product: Product; image: Product["variants"][number]["images"][number] };

export function useCart() {
  const lines = useStore(cartStore);

  const resolved = useMemo<ResolvedLine[]>(
    () =>
      lines.flatMap((l) => {
        const product = getProduct(l.slug);
        if (!product) return [];
        return [{ ...l, product, image: getVariant(product, l.colour).images[0] }];
      }),
    [lines],
  );

  const count = useMemo(() => lines.reduce((n, l) => n + l.qty, 0), [lines]);

  const subtotal = useCallback(
    (currency: CurrencyCode) => resolved.reduce((sum, l) => sum + priceIn(l.product.priceEUR, currency) * l.qty, 0),
    [resolved],
  );

  return {
    lines: resolved,
    count,
    subtotal,
    add: (slug: string, colour: ColourKey, size: Size, qty = 1) => {
      const id = lineId(slug, colour, size);
      cartStore.set((prev) => {
        const existing = prev.find((l) => l.id === id);
        if (existing) return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l));
        return [...prev, { id, slug, colour, size, qty: Math.min(MAX_QTY, qty) }];
      });
      return id;
    },
    setQty: (id: string, qty: number) =>
      cartStore.set((prev) =>
        qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
      ),
    remove: (id: string) => cartStore.set((prev) => prev.filter((l) => l.id !== id)),
    clear: () => cartStore.set([]),
  };
}

/* ------------------------------------------------------------- Wishlist */

export type WishItem = { slug: string; colour: ColourKey };

function validateWish(raw: unknown): WishItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((w): WishItem[] => {
    const slug = (w as WishItem)?.slug;
    const colour = (w as WishItem)?.colour;
    const product = typeof slug === "string" ? getProduct(slug) : undefined;
    return product && hasColour(product, colour) ? [{ slug, colour }] : [];
  });
}

const wishStore = createStore<WishItem[]>([], "wraec.wishlist.v1", validateWish);

export function useWishlist() {
  const items = useStore(wishStore);
  return {
    items,
    count: items.length,
    has: (slug: string, colour: ColourKey) => items.some((w) => w.slug === slug && w.colour === colour),
    toggle: (slug: string, colour: ColourKey) =>
      wishStore.set((prev) =>
        prev.some((w) => w.slug === slug && w.colour === colour)
          ? prev.filter((w) => !(w.slug === slug && w.colour === colour))
          : [...prev, { slug, colour }],
      ),
    remove: (slug: string, colour: ColourKey) =>
      wishStore.set((prev) => prev.filter((w) => !(w.slug === slug && w.colour === colour))),
  };
}

/* ------------------------------------------------------ Ship to / currency */

const COUNTRY_KEY = "wraec.country.v1";
const countryStore = createStore<string>(DEFAULT_COUNTRY, COUNTRY_KEY, (raw) =>
  isShippable(raw) ? raw.toUpperCase() : DEFAULT_COUNTRY,
);

/** The delivery destination. It sets the currency, prices, delivery estimate and checkout country. */
export function useShipTo() {
  const code = useStore(countryStore);
  const country = getShipCountry(code) ?? getShipCountry(DEFAULT_COUNTRY)!;
  return { country, setCountry: (c: string) => isShippable(c) && countryStore.set(c.toUpperCase()) };
}

export function useCurrency() {
  return { currency: useShipTo().country.currency };
}

/** First visit: guess the destination from the edge geo cookie or the browser's languages. */
export function bootShipTo() {
  try {
    if (window.localStorage.getItem(COUNTRY_KEY)) return;
  } catch {
    /* storage unavailable — still apply the guess for this visit */
  }
  const guess = detectCountry(document.cookie, navigator.languages ?? [navigator.language]);
  if (guess && guess !== countryStore.get()) countryStore.set(guess);
}

/* -------------------------------------------------------------- Account */

/**
 * PREVIEW ACCOUNTS — stored on this device only.
 * Integration point: replace this store with your authentication provider
 * (e.g. Auth.js, Clerk, Shopify Customer Accounts). See README → Integrations.
 */
export type Account = {
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
  newsletter: boolean;
};

const accountStore = createStore<Account | null>(null, "wraec.account.v1", (raw) => {
  const a = raw as Account | null;
  return a && typeof a.email === "string" && typeof a.firstName === "string" ? a : null;
});

export function useAccount() {
  const account = useStore(accountStore);
  return {
    account,
    signIn: (a: Account) => accountStore.set(a),
    update: (patch: Partial<Account>) => accountStore.set((prev) => (prev ? { ...prev, ...patch } : prev)),
    signOut: () => accountStore.set(null),
  };
}

/* ------------------------------------------------------------- Overlays */

export type Overlay = "menu" | "search" | "bag" | null;

const overlayStore = createStore<Overlay>(null);

export function useOverlay() {
  const overlay = useStore(overlayStore);
  return {
    overlay,
    open: (o: Exclude<Overlay, null>) => overlayStore.set(o),
    toggle: (o: Exclude<Overlay, null>) => overlayStore.set((prev) => (prev === o ? null : o)),
    close: () => overlayStore.set(null),
  };
}

export const closeOverlays = () => overlayStore.set(null);

/* ------------------------------------------------- Recently added notice */

const addedStore = createStore<{ id: string; at: number } | null>(null);

export function useLastAdded() {
  return useStore(addedStore);
}

export function markAdded(id: string) {
  addedStore.set({ id, at: Date.now() });
}

export function clearAdded() {
  if (addedStore.get()) addedStore.set(null);
}

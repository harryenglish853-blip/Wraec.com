import { colours, lines } from "./colours";
import { collections } from "./collections";
import { divisions } from "./divisions";
import { products } from "./products";
import type { Collection, ColourKey, Product, Variant } from "./types";

export * from "./types";
export { colours, lines, collections, divisions, products };
export { allSizes, sizeChart } from "./colours";
export { textures } from "./media";
export { cutoutFor, stageTone, stageWord } from "./stage";
export type { Cutout, StageTone } from "./stage";

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCollection(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug && c.published);
}

export function getVariant(product: Product, colour?: string | null): Variant {
  return product.variants.find((v) => v.colour === colour) ?? product.variants[0];
}

export function hasColour(product: Product, colour: ColourKey) {
  return product.variants.some((v) => v.colour === colour);
}

export function productsForCollection(collection: Collection): Product[] {
  if (collection.status !== "live" || !collection.filter) return [];
  return products.filter(collection.filter).sort((a, b) => a.rank - b.rank);
}

export function productHref(product: Product, colour?: ColourKey) {
  const v = colour && hasColour(product, colour) && product.variants[0].colour !== colour ? `?colour=${colour}` : "";
  return `/products/${product.slug}${v}`;
}

export function relatedProducts(product: Product, count = 4): Product[] {
  const same = products.filter((p) => p.slug !== product.slug && p.line === product.line);
  const others = products.filter((p) => p.slug !== product.slug && p.line !== product.line);
  return [...same, ...others].slice(0, count);
}

export function primaryCollectionFor(product: Product): Collection | undefined {
  if (product.line === "signature") return getCollection("signature");
  return getCollection(product.division);
}

export function lineName(product: Product) {
  return lines[product.line].name;
}

export function colourName(key: ColourKey) {
  return colours[key].name;
}

/** Every garment on the rail: one entry per colour of each piece, in house order. */
export function rackItems(list: Product[] = products, colour?: ColourKey | null, preserveOrder = false) {
  const ordered = preserveOrder ? list : [...list].sort((a, b) => a.rank - b.rank);
  return ordered.flatMap((product) =>
      product.variants
        .filter((v) => !colour || v.colour === colour)
        .map((v) => ({ product, colour: v.colour, key: `${product.slug}:${v.colour}` })),
    );
}

/** Neighbouring pieces along the rail, for the product stage. */
export function railNeighbours(product: Product) {
  const ordered = [...products].sort((a, b) => a.rank - b.rank);
  const i = ordered.findIndex((p) => p.slug === product.slug);
  return {
    prev: ordered[(i - 1 + ordered.length) % ordered.length],
    next: ordered[(i + 1) % ordered.length],
    index: i,
    total: ordered.length,
  };
}

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];

/** "thirteen" — numbers as words for editorial copy. */
export function inWords(n: number) {
  return WORDS[n] ?? String(n);
}

/** "Noir, Loden and Ecru" — every colour the collection comes in, in house order. */
export function colourList(): string {
  const used = (Object.keys(colours) as ColourKey[]).filter((c) => products.some((p) => hasColour(p, c)));
  const names = used.map((c) => colours[c].name);
  return names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : (names[0] ?? "");
}

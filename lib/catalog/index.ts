import { colours, lines } from "./colours";
import { collections } from "./collections";
import { divisions } from "./divisions";
import { products } from "./products";
import type { Collection, ColourKey, Product, Variant } from "./types";

export * from "./types";
export { colours, lines, collections, divisions, products };
export { allSizes, sizeChart } from "./colours";
export { textures } from "./media";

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

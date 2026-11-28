/**
 * Catalogue domain model.
 *
 * The house is organised as Divisions (ready-to-wear, leather goods, watches…)
 * that contain Collections (curated edits such as "Men" or "Signature Æ"),
 * which in turn are queries over Products. Adding a new division later is a
 * matter of adding entries to `divisions.ts`, `collections.ts` and products —
 * no component changes are required.
 */

export type ColourKey = "black" | "olive" | "ecru";

export type Colour = {
  key: ColourKey;
  name: string;
  /** Words shoppers might search for. */
  aliases: string[];
  hex: string;
};

export type MediaView = "front" | "back" | "three-quarter" | "detail" | "macro" | "collar" | "label" | "hem" | "campaign";

export type Media = {
  src: string;
  alt: string;
  width: number;
  height: number;
  view?: MediaView;
  /** CSS object-position used when the image is cropped by its frame. */
  focus?: string;
};

export type Size = "XS" | "S" | "M" | "L" | "XL" | "XXL";

export type LineKey = "signature" | "maison" | "atelier";

export type DivisionKey =
  | "ready-to-wear"
  | "leather-goods"
  | "accessories"
  | "watches"
  | "fine-jewellery"
  | "fragrance"
  | "home";

export type Gender = "men" | "women";

export type Variant = {
  colour: ColourKey;
  sku: string;
  images: Media[];
  available: boolean;
};

export type Product = {
  slug: string;
  name: string;
  line: LineKey;
  division: DivisionKey;
  category: string;
  /** Unisex pieces list both. */
  gender: Gender[];
  /**
   * Price in US dollars — every order, to every destination, is charged in USD.
   * Leave unset until pricing is decided: unpriced pieces can be browsed and
   * added to the bag, but not paid for online (a client advisor can reserve them).
   */
  price?: number;
  sizes: Size[];
  variants: Variant[];
  tagline: string;
  description: string;
  details: string[];
  fit: string;
  materials: string[];
  craftsmanship: string;
  care: string[];
  /** Lower numbers surface first in "featured" ordering. */
  rank: number;
  releasedAt: string;
  tags: string[];
};

export type CollectionTone = "noir" | "loden" | "leather" | "gold" | "stone";

export type Collection = {
  slug: string;
  division: DivisionKey;
  title: string;
  kicker: string;
  headline: string;
  description: string;
  hero: Media;
  /** Supporting image used in editorial inserts inside the grid. */
  editorial?: Media & { caption: string };
  tone: CollectionTone;
  status: "live" | "forthcoming";
  /** Products belonging to this collection. Ignored when forthcoming. */
  filter?: (product: Product) => boolean;
  /** Preferred colour to show first on product cards in this collection. */
  preferredColour?: ColourKey;
  /** Shown in navigation and the collections index. */
  published: boolean;
  /** Forthcoming collections can describe what is in development. */
  forthcoming?: {
    season: string;
    pieces: { name: string; note: string }[];
  };
};

export type Division = {
  key: DivisionKey;
  name: string;
  description: string;
  status: "live" | "forthcoming" | "in-development";
  /** Primary collection page for the division, if published. */
  collectionSlug?: string;
};

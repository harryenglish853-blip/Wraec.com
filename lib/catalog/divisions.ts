import type { Division } from "./types";

/**
 * The divisions of the house. Only "live" divisions sell today; the others
 * are scaffolded so that watches, jewellery, fragrance or home can launch by
 * adding products and publishing their collection — no layout work needed.
 */
export const divisions: Division[] = [
  {
    key: "ready-to-wear",
    name: "Ready-to-Wear",
    description: "Collection 001 — heavyweight cotton, sculpted in tonal relief.",
    status: "live",
    collectionSlug: "ready-to-wear",
  },
  {
    key: "leather-goods",
    name: "Leather Goods",
    description: "Pebbled leathers, debossed with the house monogram.",
    status: "forthcoming",
    collectionSlug: "leather-goods",
  },
  {
    key: "accessories",
    name: "Accessories",
    description: "Hardware in brushed antique gold, engraved by hand.",
    status: "forthcoming",
    collectionSlug: "accessories",
  },
  {
    key: "watches",
    name: "Watches",
    description: "Timepieces in development with independent watchmakers.",
    status: "in-development",
  },
  {
    key: "fine-jewellery",
    name: "Fine Jewellery",
    description: "The Æ, rendered in precious metal.",
    status: "in-development",
  },
  {
    key: "fragrance",
    name: "Fragrance",
    description: "A house scent of ash wood, smoke and iris.",
    status: "in-development",
  },
  {
    key: "home",
    name: "Home",
    description: "Objects for quiet rooms.",
    status: "in-development",
  },
];

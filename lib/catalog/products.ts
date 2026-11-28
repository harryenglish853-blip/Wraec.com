import { allSizes, colours } from "./colours";
import { media } from "./media";
import type { ColourKey, Media, Product, Variant } from "./types";

/*
 * Collection 001 — Ready-to-Wear.
 *
 * Imagery: the house's own product photography (public/media/products).
 * Prices are in US dollars (every order is charged in USD).
 * Copy, prices and material notes are drafts written from what is visible
 * in the photography — confirm them against production specs before launch.
 */

const COMMON_CARE = [
  "Machine wash inside out at 30°C on a delicate cycle",
  "Do not tumble dry — dry flat, away from direct heat",
  "Iron on the reverse, avoiding the embroidery",
  "Do not bleach",
];

const COMMON_MATERIALS = ["100% cotton heavyweight jersey", "Ribbed cotton collar", "Tonal raised embroidery"];

const OVERSIZED_FIT =
  "Oversized, boxy fit with a dropped shoulder and elbow-length sleeve. Take your usual size for the intended drape, or one size down for a closer line.";

function gallery(
  slug: string,
  colour: ColourKey,
  name: string,
  main: "front" | "back" = "front",
  focus?: string,
): Media[] {
  const c = colours[colour].name;
  const base = `/media/products/${slug}-${colour}`;
  return [
    media(`${base}-${main}.jpg`, `${name} in ${c}, ${main} view`, main, focus),
    media(`${base}-detail.jpg`, `${name} in ${c}, close-up of the raised embroidery`, "detail"),
    media(`${base}-collar.jpg`, `${name} in ${c}, ribbed collar and woven house label`, "collar"),
  ];
}

function variant(slug: string, code: string, colour: ColourKey, name: string, main: "front" | "back" = "front", focus?: string): Variant {
  return {
    colour,
    sku: `WR001-${code}-${colour === "black" ? "NR" : "LD"}`,
    images: gallery(slug, colour, name, main, focus),
    available: true,
  };
}

const base = {
  division: "ready-to-wear" as const,
  category: "T-Shirts",
  gender: ["men", "women"] as Product["gender"],
  sizes: allSizes,
  fit: OVERSIZED_FIT,
  care: COMMON_CARE,
};

export const products: Product[] = [
  {
    ...base,
    slug: "grand-aesc-tee",
    name: "Grand Æ Tee",
    line: "signature",
    price: 650,
    rank: 1,
    releasedAt: "2026-10-01",
    tagline: "The monogram at its fullest scale.",
    description:
      "The house monogram, raised across the chest at monumental scale. Each stroke of the Æ is built up in dense tonal embroidery so that it reads in light and shadow rather than colour — a statement made in relief.",
    details: [
      "Oversized Æ monogram in raised tonal embroidery across the chest",
      "Ribbed crew neck",
      "Dropped shoulder, elbow-length sleeve",
      "Woven Collection 001 label at the neck",
    ],
    materials: COMMON_MATERIALS,
    craftsmanship:
      "The monogram is padded beneath the embroidery to give it depth, then finished tone-on-tone so the letterform sits in the cloth like a carving.",
    tags: ["monogram", "aesc", "statement", "embroidery"],
    variants: [variant("grand-aesc-tee", "GAE", "olive", "Grand Æ Tee", "front", "50% 40%")],
  },
  {
    ...base,
    slug: "aesc-monogram-tee",
    name: "Æ Monogram Tee",
    line: "signature",
    price: 495,
    rank: 2,
    releasedAt: "2026-10-01",
    tagline: "A single letter, held at the centre.",
    description:
      "A quiet emblem placed at the heart of the chest. The Æ — the ligature at the root of the house name — is embroidered tone-on-tone with a soft sheen, visible only as the light moves across it.",
    details: [
      "Centred Æ emblem in tonal embroidery",
      "Ribbed crew neck",
      "Dropped shoulder, elbow-length sleeve",
      "Numbered woven Collection 001 label",
    ],
    materials: COMMON_MATERIALS,
    craftsmanship:
      "A satin-stitched emblem worked densely enough to catch light, finished in the exact shade of the cloth.",
    tags: ["monogram", "aesc", "emblem", "essential"],
    variants: [
      variant("aesc-monogram-tee", "AMN", "black", "Æ Monogram Tee", "front", "50% 34%"),
      variant("aesc-monogram-tee", "AMN", "olive", "Æ Monogram Tee", "front", "50% 34%"),
    ],
  },
  {
    ...base,
    slug: "aesc-arc-tee",
    name: "Æ Arc Tee",
    line: "signature",
    price: 680,
    rank: 3,
    releasedAt: "2026-10-01",
    tagline: "A sweeping seam that ends in the monogram.",
    description:
      "A curved, double-stitched seam rises from the hem and resolves into a raised Æ at the lower front — a single gesture drawn across the body. Asymmetric, architectural, and entirely tonal.",
    details: [
      "Sculpted curved seam with double topstitching",
      "Raised Æ monogram at the lower front",
      "Ribbed crew neck",
      "Woven Collection 001 label at the neck",
    ],
    materials: COMMON_MATERIALS,
    craftsmanship:
      "The arc is cut as a separate panel and joined with a corded seam, so the line holds its shape through wear.",
    tags: ["monogram", "aesc", "seam", "asymmetric"],
    variants: [variant("aesc-arc-tee", "ARC", "black", "Æ Arc Tee", "front", "60% 60%")],
  },
  {
    ...base,
    slug: "aesc-dos-tee",
    name: "Æ Dos Tee",
    line: "signature",
    price: 640,
    rank: 4,
    releasedAt: "2026-10-01",
    tagline: "The monogram, carried on the back.",
    description:
      "Named for the French word for back. A grand Æ is raised across the shoulders and framed by a curved yoke and raglan seaming — the piece that announces itself as you leave the room.",
    details: [
      "Grand Æ monogram in raised tonal embroidery across the back",
      "Curved back yoke and raglan seam",
      "Ribbed crew neck",
      "Woven Collection 001 label at the neck",
    ],
    materials: COMMON_MATERIALS,
    craftsmanship:
      "The yoke is cut on a curve that follows the shoulder blades, giving the monogram a frame that moves with the body.",
    tags: ["monogram", "aesc", "back", "yoke"],
    variants: [variant("aesc-dos-tee", "DOS", "black", "Æ Dos Tee", "back", "56% 30%")],
  },
  {
    ...base,
    slug: "wordmark-tee",
    name: "Wræc Wordmark Tee",
    line: "maison",
    price: 460,
    rank: 5,
    releasedAt: "2026-10-01",
    tagline: "The house name, raised in tonal relief.",
    description:
      "The foundation of the wardrobe. The Wræc wordmark is set across the chest in raised tonal embroidery — legible up close, silent from across the room.",
    details: [
      "Wræc wordmark in raised tonal embroidery",
      "Ribbed crew neck",
      "Dropped shoulder, elbow-length sleeve",
      "Woven house label at the neck",
    ],
    materials: COMMON_MATERIALS,
    craftsmanship: "Embroidered with a padded underlay so each serif of the wordmark stands proud of the cloth.",
    tags: ["wordmark", "logo", "essential"],
    variants: [
      variant("wordmark-tee", "WMK", "black", "Wræc Wordmark Tee", "front", "50% 30%"),
      variant("wordmark-tee", "WMK", "olive", "Wræc Wordmark Tee", "front", "50% 30%"),
    ],
  },
  {
    ...base,
    slug: "plaque-tee",
    name: "Wræc Plaque Tee",
    line: "maison",
    price: 505,
    rank: 6,
    releasedAt: "2026-10-01",
    tagline: "A wordmark set within a raised tablet.",
    description:
      "The wordmark framed within a raised rectangular plaque, like a seal pressed into the cloth. Precise, tonal and quietly graphic.",
    details: [
      "Raised tonal plaque framing the Wræc wordmark",
      "Ribbed crew neck",
      "Dropped shoulder, elbow-length sleeve",
      "Woven Collection 001 label at the neck",
    ],
    materials: COMMON_MATERIALS,
    craftsmanship: "The plaque is built in two layers of embroidery so the wordmark is debossed within a raised field.",
    tags: ["wordmark", "plaque", "logo"],
    variants: [variant("plaque-tee", "PLQ", "olive", "Wræc Plaque Tee", "front", "50% 30%")],
  },
  {
    ...base,
    slug: "meridian-tee",
    name: "Meridian Tee",
    line: "atelier",
    price: 530,
    rank: 7,
    releasedAt: "2026-10-01",
    tagline: "A vertical line drawn from collar to hem.",
    description:
      "Three fine, raised ribs run uninterrupted from the collar to the hem, set off-centre like a meridian on a map. A small wordmark sits beside them in a soft metallic thread.",
    details: [
      "Triple raised rib running collar to hem",
      "Wræc wordmark in tonal metallic thread",
      "Ribbed crew neck",
      "Woven house label at the neck",
    ],
    materials: ["100% cotton heavyweight jersey", "Ribbed cotton collar", "Metallic-thread embroidery"],
    craftsmanship: "The ribs are stitched as raised pintucks, keeping the line perfectly straight from collar to hem.",
    tags: ["stripe", "line", "wordmark", "metallic"],
    variants: [variant("meridian-tee", "MRD", "black", "Meridian Tee", "front", "58% 35%")],
  },
  {
    ...base,
    slug: "contour-wordmark-tee",
    name: "Contour Wordmark Tee",
    line: "atelier",
    price: 595,
    rank: 8,
    releasedAt: "2026-10-01",
    tagline: "Curved panels that sculpt the silhouette.",
    description:
      "Curved, double-stitched side panels draw the eye inward and give the boxy body a sculpted line. The wordmark is raised across the chest at full width.",
    details: [
      "Curved side panels with double topstitching",
      "Full-width Wræc wordmark in raised tonal embroidery",
      "Ribbed crew neck",
      "Woven house label at the neck",
    ],
    materials: COMMON_MATERIALS,
    craftsmanship: "Each contour panel is cut separately and joined with a flat, double-stitched seam.",
    tags: ["wordmark", "panel", "seam", "contour"],
    variants: [variant("contour-wordmark-tee", "CNT", "black", "Contour Wordmark Tee", "front", "50% 18%")],
  },
  {
    ...base,
    slug: "yoke-wordmark-tee",
    name: "Yoke Wordmark Tee",
    line: "atelier",
    price: 595,
    rank: 9,
    releasedAt: "2026-10-01",
    tagline: "The wordmark, crowned by a curved yoke.",
    description:
      "A sweeping yoke seam arcs beneath a full-width wordmark, framing the chest like an architectural lintel. Generous, deliberate and tonal.",
    details: [
      "Curved chest yoke with corded seam",
      "Full-width Wræc wordmark in raised tonal embroidery",
      "Ribbed crew neck",
      "Woven house label at the neck",
    ],
    materials: COMMON_MATERIALS,
    craftsmanship: "The yoke is joined with a corded seam that echoes the curve of the collar above it.",
    tags: ["wordmark", "yoke", "seam"],
    variants: [variant("yoke-wordmark-tee", "YOK", "olive", "Yoke Wordmark Tee", "front", "50% 18%")],
  },
  {
    ...base,
    slug: "aesc-contour-tee",
    name: "Æ Contour Tee",
    line: "atelier",
    price: 570,
    rank: 10,
    releasedAt: "2026-10-01",
    tagline: "Sculpted panels with an emblem at the heart.",
    description:
      "Curved panel seams trace the body from shoulder to hem, while a raised Æ sits at the chest — a study in proportion, finished entirely tone-on-tone.",
    details: [
      "Curved panel seams with visible topstitching",
      "Raised Æ emblem at the chest",
      "Ribbed crew neck",
      "Woven Collection 001 label at the neck",
    ],
    materials: COMMON_MATERIALS,
    craftsmanship: "Six panels are cut and joined so that each seam follows the natural line of the torso.",
    tags: ["monogram", "aesc", "panel", "contour"],
    variants: [variant("aesc-contour-tee", "ACN", "olive", "Æ Contour Tee", "front", "60% 34%")],
  },
];

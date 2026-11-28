import { allSizes, colours } from "./colours";
import { media } from "./media";
import type { ColourKey, Media, Product, Variant } from "./types";

/*
 * Collection 001 — Ready-to-Wear.
 *
 * Imagery: the house's own product photography (public/media/products),
 * including the six-view studio sheets where they exist. Colours: Noir, Loden, Ecru.
 * Prices are not set yet. Add `price` (in US dollars) to each piece when
 * pricing is decided — every order is charged in USD.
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

/**
 * Full studio set: the main photograph plus the six-view sheet (front or back,
 * three-quarter, close-up, woven label and hem).
 */
function studioGallery(slug: string, colour: ColourKey, name: string, main: "front" | "back", focus?: string): Media[] {
  const c = colours[colour].name;
  const base = `/media/products/${slug}-${colour}`;
  const other =
    main === "back"
      ? media(`${base}-front-alt.jpg`, `${name} in ${c}, front view`, "front")
      : media(`${base}-back.jpg`, `${name} in ${c}, back view`, "back");
  return [
    media(`${base}-${main}.jpg`, `${name} in ${c}, ${main} view`, main, focus),
    media(`${base}-three-quarter.jpg`, `${name} in ${c}, three-quarter view${main === "back" ? " from behind" : ""}`, "three-quarter"),
    other,
    media(`${base}-macro.jpg`, `${name} in ${c}, close-up of the raised embroidery`, "macro"),
    media(`${base}-label.jpg`, `${name} in ${c}, ribbed collar and woven Collection 001 label`, "label"),
    media(`${base}-hem.jpg`, `${name} in ${c}, sleeve hem and topstitching`, "hem"),
  ];
}

const COLOUR_CODES: Record<ColourKey, string> = { black: "NR", olive: "LD", ecru: "EC" };

function variant(
  slug: string,
  code: string,
  colour: ColourKey,
  name: string,
  main: "front" | "back" = "front",
  focus?: string,
  studio = false,
): Variant {
  return {
    colour,
    sku: `WR001-${code}-${COLOUR_CODES[colour]}`,
    images: studio ? studioGallery(slug, colour, name, main, focus) : gallery(slug, colour, name, main, focus),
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
    slug: "aesc-outline-tee",
    name: "Æ Outline Tee",
    line: "signature",
    rank: 5,
    releasedAt: "2026-10-01",
    tagline: "The monogram, drawn as a single raised line.",
    description:
      "A monumental Æ traced in a raised tonal outline, its long diagonal running from hem to shoulder. The letterform is drawn rather than filled — architecture in relief, in undyed Ecru.",
    details: [
      "Monumental Æ outlined in raised tonal relief",
      "Ribbed crew neck",
      "Dropped shoulder, elbow-length sleeve",
      "Woven Collection 001 label at the neck",
    ],
    materials: COMMON_MATERIALS,
    craftsmanship: "The outline is built from a corded relief that follows every curve of the letterform, so the Æ reads as a single continuous line.",
    tags: ["monogram", "aesc", "outline", "statement"],
    variants: [variant("aesc-outline-tee", "AOL", "ecru", "Æ Outline Tee", "front", "62% 55%")],
  },
  {
    ...base,
    slug: "grand-wordmark-tee",
    name: "Grand Wordmark Tee",
    line: "maison",
    rank: 7,
    releasedAt: "2026-10-01",
    tagline: "The house name, at full scale.",
    description:
      "The Wræc wordmark set across the chest at full width in deep tonal relief — the most direct statement of the house, kept quiet by colour.",
    details: [
      "Full-width Wræc wordmark in raised tonal embroidery",
      "Ribbed crew neck",
      "Dropped shoulder, elbow-length sleeve",
      "Woven Collection 001 label at the neck",
    ],
    materials: COMMON_MATERIALS,
    craftsmanship: "Each letter is padded beneath the embroidery so the wordmark stands proud of the cloth and catches the light.",
    tags: ["wordmark", "logo", "statement"],
    variants: [variant("grand-wordmark-tee", "GWM", "ecru", "Grand Wordmark Tee", "front", "50% 26%")],
  },
  {
    ...base,
    slug: "colonnade-tee",
    name: "Colonnade Tee",
    line: "atelier",
    rank: 10,
    releasedAt: "2026-10-01",
    tagline: "Raised columns beneath the wordmark.",
    description:
      "Three raised columns descend from a curved neckline yoke, with the wordmark set just beneath the collar — a façade drawn in cloth.",
    details: [
      "Curved neckline yoke framing the Wræc wordmark",
      "Three raised vertical seams, yoke to hem",
      "Ribbed crew neck",
      "Woven Collection 001 label at the neck",
    ],
    materials: COMMON_MATERIALS,
    craftsmanship: "The columns are stitched as raised, corded seams, kept perfectly parallel from the yoke to the hem.",
    tags: ["wordmark", "seam", "column", "architectural"],
    variants: [variant("colonnade-tee", "CLN", "ecru", "Colonnade Tee", "front", "50% 30%")],
  },
  {
    ...base,
    slug: "grand-aesc-tee",
    name: "Grand Æ Tee",
    line: "signature",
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
    variants: [variant("grand-aesc-tee", "GAE", "olive", "Grand Æ Tee", "front", "50% 40%", true)],
  },
  {
    ...base,
    slug: "aesc-monogram-tee",
    name: "Æ Monogram Tee",
    line: "signature",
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
      variant("aesc-monogram-tee", "AMN", "olive", "Æ Monogram Tee", "front", "50% 34%", true),
    ],
  },
  {
    ...base,
    slug: "aesc-arc-tee",
    name: "Æ Arc Tee",
    line: "signature",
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
    variants: [variant("aesc-arc-tee", "ARC", "black", "Æ Arc Tee", "front", "60% 60%", true)],
  },
  {
    ...base,
    slug: "aesc-dos-tee",
    name: "Æ Dos Tee",
    line: "signature",
    rank: 4,
    releasedAt: "2026-10-01",
    tagline: "The monogram, carried on the back.",
    description:
      "Named for the French word for back. The front is left entirely plain; a grand Æ is raised across the shoulders, framed by a curved yoke and raglan seaming — the piece that announces itself as you leave the room.",
    details: [
      "Grand Æ monogram in raised tonal embroidery across the back",
      "Plain front",
      "Curved back yoke and raglan seam",
      "Ribbed crew neck",
      "Woven Collection 001 label at the neck",
    ],
    materials: COMMON_MATERIALS,
    craftsmanship:
      "The yoke is cut on a curve that follows the shoulder blades, giving the monogram a frame that moves with the body.",
    tags: ["monogram", "aesc", "back", "yoke"],
    variants: [variant("aesc-dos-tee", "DOS", "black", "Æ Dos Tee", "back", "56% 30%", true)],
  },
  {
    ...base,
    slug: "wordmark-tee",
    name: "Wræc Wordmark Tee",
    line: "maison",
    rank: 6,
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
      variant("wordmark-tee", "WMK", "olive", "Wræc Wordmark Tee", "front", "50% 30%", true),
    ],
  },
  {
    ...base,
    slug: "plaque-tee",
    name: "Wræc Plaque Tee",
    line: "maison",
    rank: 8,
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
    rank: 9,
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
    rank: 11,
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
    rank: 12,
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
    rank: 13,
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
    variants: [
      variant("aesc-contour-tee", "ACN", "olive", "Æ Contour Tee", "front", "60% 34%"),
      variant("aesc-contour-tee", "ACN", "ecru", "Æ Contour Tee", "front", "60% 34%", true),
    ],
  },
];

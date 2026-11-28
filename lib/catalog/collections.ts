import { media, textures } from "./media";
import type { Collection } from "./types";

export const collections: Collection[] = [
  {
    slug: "women",
    division: "ready-to-wear",
    title: "Women",
    kicker: "Collection 001",
    headline: "Proportion, held in quiet.",
    description:
      "Oversized silhouettes cut to be worn with intention — the monogram, the wordmark and sculpted seams, finished tone-on-tone in Noir, Loden and Ecru.",
    hero: media(
      "/media/products/aesc-monogram-tee-olive-front.jpg",
      "Æ Monogram Tee in Loden, the monogram embroidered at the centre of the chest",
      "front",
      "50% 32%",
    ),
    editorial: {
      ...media(
        "/media/products/aesc-contour-tee-olive-detail.jpg",
        "Close-up of the raised Æ emblem and contour seam in Loden",
        "detail",
      ),
      caption: "Every seam is a line drawn with purpose.",
    },
    tone: "loden",
    status: "live",
    filter: (p) => p.gender.includes("women"),
    preferredColour: "olive",
    published: true,
  },
  {
    slug: "men",
    division: "ready-to-wear",
    title: "Men",
    kicker: "Collection 001",
    headline: "Built in relief, worn in silence.",
    description:
      "Heavyweight cotton with architectural seaming and raised tonal embroidery. Boxy, deliberate, and made to last beyond a season.",
    hero: media(
      "/media/products/contour-wordmark-tee-black-front.jpg",
      "Contour Wordmark Tee in Noir with curved side panels",
      "front",
      "50% 16%",
    ),
    editorial: {
      ...media(
        "/media/products/meridian-tee-black-detail.jpg",
        "Close-up of the Meridian Tee's raised ribs and metallic wordmark",
        "detail",
      ),
      caption: "Three raised ribs, drawn from collar to hem.",
    },
    tone: "noir",
    status: "live",
    filter: (p) => p.gender.includes("men"),
    preferredColour: "black",
    published: true,
  },
  {
    slug: "ready-to-wear",
    division: "ready-to-wear",
    title: "Ready-to-Wear",
    kicker: "Collection 001 — Autumn–Winter 2026",
    headline: "The complete first collection.",
    description:
      "Thirteen pieces across three lines — Signature Æ, Maison and Atelier — in three colours chosen to recede: Noir, Loden and Ecru.",
    hero: media(
      "/media/products/aesc-dos-tee-black-back.jpg",
      "Æ Dos Tee in Noir, seen from the back with the grand monogram across the shoulders",
      "back",
      "56% 28%",
    ),
    editorial: {
      ...media(
        "/media/products/grand-aesc-tee-olive-detail.jpg",
        "Close-up of the Grand Æ monogram in Loden",
        "detail",
      ),
      caption: "The Æ — two letters bound as one.",
    },
    tone: "stone",
    status: "live",
    filter: (p) => p.division === "ready-to-wear",
    published: true,
  },
  {
    slug: "signature",
    division: "ready-to-wear",
    title: "Signature Æ",
    kicker: "The Monogram",
    headline: "Two letters, bound as one.",
    description:
      "The pieces that carry the house monogram — from a single emblem at the heart to a grand Æ raised across the back.",
    hero: media(
      "/media/products/grand-aesc-tee-olive-front.jpg",
      "Grand Æ Tee in Loden, the monogram raised across the chest",
      "front",
      "50% 38%",
    ),
    editorial: {
      ...media(
        "/media/products/aesc-dos-tee-black-detail.jpg",
        "Close-up of the grand Æ raised across the back of the Æ Dos Tee",
        "detail",
      ),
      caption: "Carved in thread, read in shadow.",
    },
    tone: "gold",
    status: "live",
    filter: (p) => p.line === "signature",
    published: true,
  },
  {
    slug: "leather-goods",
    division: "leather-goods",
    title: "Leather Goods",
    kicker: "Forthcoming",
    headline: "Leather, pressed with the monogram.",
    description:
      "The house's first leather pieces are in development: full-grain pebbled calfskin, debossed with the Æ and finished by hand at the edges.",
    hero: textures.leatherMonogram,
    tone: "leather",
    status: "forthcoming",
    published: true,
    forthcoming: {
      season: "2027",
      pieces: [
        { name: "The Æ Tote", note: "Pebbled calfskin, debossed monogram, hand-painted edges" },
        { name: "Card Case", note: "Four slots, a single debossed Æ" },
        { name: "Document Folio", note: "Unlined calfskin, softened by hand" },
      ],
    },
  },
  {
    slug: "accessories",
    division: "accessories",
    title: "Accessories",
    kicker: "Forthcoming",
    headline: "Hardware, engraved by hand.",
    description:
      "Belts, key rings and small objects in brushed antique gold — each engraved with the monogram and finished to be handled for decades.",
    hero: textures.goldMonogram,
    tone: "gold",
    status: "forthcoming",
    published: true,
    forthcoming: {
      season: "2027",
      pieces: [
        { name: "Æ Buckle Belt", note: "Brushed antique-gold buckle on black calfskin" },
        { name: "Key Ring", note: "Solid brass, engraved monogram" },
        { name: "Collar Pin", note: "A single Æ in antique gold" },
      ],
    },
  },
];

export const navCollections = collections.filter((c) => c.published);

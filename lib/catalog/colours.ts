import type { Colour, ColourKey, LineKey, Size } from "./types";

export const colours: Record<ColourKey, Colour> = {
  black: {
    key: "black",
    name: "Noir",
    aliases: ["black", "noir", "dark", "charcoal"],
    hex: "#151413",
  },
  olive: {
    key: "olive",
    name: "Loden",
    aliases: ["olive", "loden", "green", "khaki", "moss"],
    hex: "#4b4a2d",
  },
  ecru: {
    key: "ecru",
    name: "Ecru",
    aliases: ["ecru", "cream", "beige", "sand", "bone", "natural", "stone", "off-white", "neutral"],
    hex: "#d9ccb3",
  },
};

export const lines: Record<LineKey, { name: string; description: string }> = {
  signature: {
    name: "Signature Æ",
    description: "Pieces carrying the house monogram, the Æ.",
  },
  maison: {
    name: "Maison",
    description: "The house name, rendered in tonal relief.",
  },
  atelier: {
    name: "Atelier",
    description: "Architectural seaming and sculpted panels.",
  },
};

export const allSizes: Size[] = ["XS", "S", "M", "L", "XL", "XXL"];

/**
 * Garment measurements in centimetres, taken flat.
 * Draft values for an oversized, boxy silhouette — replace with the
 * production spec sheet before launch.
 */
export const sizeChart: { size: Size; chest: number; length: number; shoulder: number; sleeve: number }[] = [
  { size: "XS", chest: 58, length: 68, shoulder: 56, sleeve: 24 },
  { size: "S", chest: 60, length: 70, shoulder: 58, sleeve: 25 },
  { size: "M", chest: 62, length: 72, shoulder: 60, sleeve: 26 },
  { size: "L", chest: 64, length: 74, shoulder: 62, sleeve: 27 },
  { size: "XL", chest: 66, length: 76, shoulder: 64, sleeve: 28 },
  { size: "XXL", chest: 68, length: 78, shoulder: 66, sleeve: 29 },
];

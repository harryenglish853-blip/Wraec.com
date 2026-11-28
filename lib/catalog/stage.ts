import { cutoutMeta } from "./cutout-meta";
import { colours } from "./colours";
import type { ColourKey, Product } from "./types";

/**
 * "The Rack" — every garment is cut out of its studio photograph and hung on
 * a rail. On its product page each piece stands on a stage of its own colour,
 * with a single word set large behind it.
 */

export type Cutout = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Where the hanger hook meets the collar, as fractions of the image. */
  neckX: number;
  neckY: number;
};

export type StageTone = {
  /** CSS background for the stage. */
  background: string;
  /** Solid base colour (crossfades, browser chrome). */
  base: string;
  /** Text colour family on this stage. */
  text: "light" | "dark";
};

const tone = (from: string, to: string, text: StageTone["text"], glow = "rgba(255,255,255,0.10)"): StageTone => ({
  background: `radial-gradient(ellipse 70% 60% at 38% 42%, ${glow}, transparent 70%), linear-gradient(160deg, ${from} 0%, ${to} 100%)`,
  base: from,
  text,
});

/** One stage per garment — the house palette, pushed into rich, quiet tones. */
const tones: Record<string, StageTone> = {
  "grand-aesc-tee:olive": tone("#d8c8a4", "#bba57c", "dark", "rgba(255,248,230,0.45)"),
  "aesc-monogram-tee:black": tone("#efe9de", "#d9cfbe", "dark", "rgba(255,255,255,0.6)"),
  "aesc-monogram-tee:olive": tone("#cdc6b7", "#aea592", "dark", "rgba(255,255,255,0.35)"),
  "aesc-arc-tee:black": tone("#531f22", "#270d0f", "light", "rgba(255,190,170,0.12)"),
  "aesc-dos-tee:black": tone("#b4975f", "#86693b", "dark", "rgba(255,236,190,0.35)"),
  "wordmark-tee:black": tone("#33302c", "#141312", "light", "rgba(255,240,220,0.10)"),
  "wordmark-tee:olive": tone("#e8e1d3", "#d2c8b5", "dark", "rgba(255,255,255,0.55)"),
  "plaque-tee:olive": tone("#adae9b", "#87897a", "dark", "rgba(255,255,240,0.35)"),
  "meridian-tee:black": tone("#3b414b", "#1b1e24", "light", "rgba(210,220,240,0.12)"),
  "contour-wordmark-tee:black": tone("#d9d2c5", "#bdb4a3", "dark", "rgba(255,255,255,0.45)"),
  "yoke-wordmark-tee:olive": tone("#38381f", "#18180f", "light", "rgba(230,230,170,0.10)"),
  "aesc-contour-tee:olive": tone("#8e816d", "#62574a", "light", "rgba(255,240,215,0.18)"),
  // Ecru pieces stand on deep, warm grounds so the undyed cloth glows.
  "aesc-contour-tee:ecru": tone("#3e3128", "#1d1611", "light", "rgba(255,225,190,0.14)"),
  "aesc-outline-tee:ecru": tone("#5b4734", "#2e2318", "light", "rgba(255,230,195,0.16)"),
  "grand-wordmark-tee:ecru": tone("#222833", "#0f1218", "light", "rgba(220,225,240,0.10)"),
  "colonnade-tee:ecru": tone("#3c3c25", "#1a1a10", "light", "rgba(235,235,190,0.12)"),
};

const words: Record<string, string> = {
  "grand-aesc-tee": "Grand",
  "aesc-monogram-tee": "Emblem",
  "aesc-arc-tee": "Arc",
  "aesc-dos-tee": "Dos",
  "wordmark-tee": "Wræc",
  "plaque-tee": "Plaque",
  "meridian-tee": "Meridian",
  "contour-wordmark-tee": "Contour",
  "yoke-wordmark-tee": "Yoke",
  "aesc-contour-tee": "Æsc",
  "aesc-outline-tee": "Outline",
  "grand-wordmark-tee": "Relief",
  "colonnade-tee": "Colonnade",
};

const fallbackTone = tone("#efe9de", "#d9cfbe", "dark");

export function stageTone(product: Product, colour: ColourKey): StageTone {
  return tones[`${product.slug}:${colour}`] ?? fallbackTone;
}

export function stageWord(product: Product): string {
  return words[product.slug] ?? product.name.split(" ")[0];
}

export function cutoutFor(product: Product, colour: ColourKey): Cutout {
  const src = `/media/cutouts/${product.slug}-${colour}.webp`;
  const meta = cutoutMeta[src];
  if (!meta) throw new Error(`Missing cutout for ${product.slug} (${colour}). Regenerate the cutouts.`);
  const view = product.variants.find((v) => v.colour === colour)?.images[0].view === "back" ? "seen from the back" : "on its hanger";
  return { src, alt: `${product.name} in ${colours[colour].name}, ${view}`, ...meta };
}

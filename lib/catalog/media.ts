import { mediaSizes } from "./media-sizes";
import type { Media, MediaView } from "./types";

/** Build a Media object for a file in /public, reading its intrinsic size. */
export function media(src: string, alt: string, view?: MediaView, focus?: string): Media {
  const size = mediaSizes[src];
  if (!size) throw new Error(`Unknown media file: ${src}. Re-run the media manifest script.`);
  return { src, alt, width: size[0], height: size[1], view, focus };
}

export const textures = {
  leatherMonogram: media(
    "/media/textures/leather-aesc.jpg",
    "Black pebbled leather with the Æ monogram debossed at its centre",
    "campaign",
    "50% 46%",
  ),
  leatherPlain: media("/media/textures/leather-plain.jpg", "Black pebbled leather grain", "campaign"),
  goldMonogram: media(
    "/media/textures/gold-aesc.jpg",
    "Brushed antique-gold plate engraved with the Æ monogram",
    "campaign",
    "50% 48%",
  ),
};

import type { MetadataRoute } from "next";
import { collections, products } from "@/lib/catalog";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-28");
  const pages = ["", "/collections", "/house", "/contact", "/client-services/shipping-returns", "/legal/privacy", "/legal/terms"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.6 })),
    ...collections
      .filter((c) => c.published)
      .map((c) => ({ url: `${site.url}/collections/${c.slug}`, lastModified, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...products.map((p) => ({
      url: `${site.url}/products/${p.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      images: p.variants.map((v) => `${site.url}${v.images[0].src}`),
    })),
  ];
}

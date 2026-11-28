import { colours, collections, lines, products } from "@/lib/catalog";
import type { ColourKey, Product } from "@/lib/catalog";

export type SearchHit = { product: Product; colour?: ColourKey; score: number };

export type PageHit = { title: string; href: string; description: string };

const pages: (PageHit & { keywords: string })[] = [
  { title: "The House", href: "/house", description: "Philosophy, name and heritage", keywords: "about house story heritage history philosophy name meaning wraec aesc" },
  { title: "Shipping & Returns", href: "/client-services/shipping-returns", description: "Delivery, duties and returns", keywords: "shipping delivery returns refund exchange duties customs international countries united states usa canada europe asia japan korea china hong kong singapore uk" },
  { title: "Contact", href: "/contact", description: "Speak with a client advisor", keywords: "contact help advisor email appointment client services support" },
  { title: "Privacy Policy", href: "/legal/privacy", description: "How we care for your data", keywords: "privacy data cookies gdpr" },
  { title: "Terms & Conditions", href: "/legal/terms", description: "Terms of sale and use", keywords: "terms conditions legal sale" },
  ...collections
    .filter((c) => c.published)
    .map((c) => ({
      title: c.title,
      href: `/collections/${c.slug}`,
      description: c.status === "forthcoming" ? "Forthcoming" : c.headline,
      keywords: `${c.title} ${c.kicker} ${c.description}`.toLowerCase(),
    })),
];

function normalise(s: string) {
  return s
    .toLowerCase()
    .replace(/æ/g, "ae")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ");
}

export function searchProducts(query: string): SearchHit[] {
  const terms = normalise(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const hits: SearchHit[] = [];
  for (const product of products) {
    const core = normalise(
      [product.name, product.slug.replace(/-/g, " "), lines[product.line].name, product.category, ...product.tags].join(" "),
    ).replace(/\baesc\b/g, "ae aesc");
    const body = normalise([product.tagline, product.description, ...product.details].join(" "));
    let score = 0;
    let matchedColour: ColourKey | undefined;
    let allMatched = true;
    for (const term of terms) {
      let termScore = 0;
      if (core.includes(term)) termScore += core.split(/\s+/).includes(term) ? 6 : 4;
      if (body.includes(term)) termScore += 1;
      for (const v of product.variants) {
        const c = colours[v.colour];
        if ([c.name, ...c.aliases].some((a) => normalise(a).startsWith(term))) {
          termScore += 5;
          matchedColour = v.colour;
        }
      }
      if (["tee", "tees", "t", "shirt", "tshirt", "top", "tops"].includes(term)) termScore += 2;
      if (!termScore) allMatched = false;
      score += termScore;
    }
    if (allMatched && score > 0) hits.push({ product, colour: matchedColour, score });
  }
  return hits.sort((a, b) => b.score - a.score || a.product.rank - b.product.rank);
}

export function searchPages(query: string): PageHit[] {
  const terms = normalise(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return pages
    .filter((p) => terms.every((t) => normalise(`${p.title} ${p.keywords}`).includes(t)))
    .map(({ title, href, description }) => ({ title, href, description }));
}

export const popularSearches = ["Æ Monogram", "Loden", "Signature", "Wordmark", "Noir"];

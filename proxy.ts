import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { collections } from "@/lib/catalog/collections";
import { products } from "@/lib/catalog/products";

const productSlugs = new Set(products.map((p) => p.slug));
const collectionSlugs = new Set(collections.filter((c) => c.published).map((c) => c.slug));

/**
 * Unknown product or collection URLs would otherwise be served from the
 * prerendered shell with a 200 status (a "soft 404"). Answer them with a
 * real 404 before rendering starts.
 */
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  const known = section === "products" ? productSlugs.has(slug) : collectionSlugs.has(slug);
  if (known) return NextResponse.next();
  return NextResponse.rewrite(new URL("/__not-found", request.url), { status: 404 });
}

export const config = {
  matcher: ["/products/:slug", "/collections/:slug"],
};

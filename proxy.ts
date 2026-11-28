import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { collections } from "@/lib/catalog/collections";
import { products } from "@/lib/catalog/products";
import { COUNTRY_COOKIE, isShippable } from "@/lib/markets";

const productSlugs = new Set(products.map((p) => p.slug));
const collectionSlugs = new Set(collections.filter((c) => c.published).map((c) => c.slug));

/**
 * 1. Unknown product or collection URLs would otherwise be served from the
 *    prerendered shell with a 200 status (a "soft 404"). Answer them with a
 *    real 404 before rendering starts.
 * 2. On a first visit, remember the visitor's country from the edge's geo
 *    header (Vercel sets x-vercel-ip-country) so prices and delivery open in
 *    the right market. The visitor can always change it under "Ship to".
 */
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  let response = NextResponse.next();
  if (section === "products" || section === "collections") {
    const known = slug === undefined || (section === "products" ? productSlugs.has(slug) : collectionSlugs.has(slug));
    if (!known) response = NextResponse.rewrite(new URL("/__not-found", request.url), { status: 404 });
  }

  if (!request.cookies.has(COUNTRY_COOKIE)) {
    const geo = request.headers.get("x-vercel-ip-country");
    if (isShippable(geo)) {
      response.cookies.set(COUNTRY_COOKIE, geo.toUpperCase(), { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    }
  }
  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|media|favicon.ico|icon.png|apple-icon.png|opengraph-image|twitter-image|sitemap.xml|robots.txt|manifest.webmanifest).*)"],
};

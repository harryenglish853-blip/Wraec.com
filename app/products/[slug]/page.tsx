import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductView, ProductViewWithParams } from "@/components/product/ProductView";
import { colours, getProduct, lines, primaryCollectionFor, products, railNeighbours, relatedProducts } from "@/lib/catalog";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const img = product.variants[0].images[0];
  const description = `${product.tagline} ${product.description}`;
  return {
    title: product.name,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} — Wræc`,
      description,
      images: [{ url: img.src, width: img.width, height: img.height, alt: img.alt }],
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const c = primaryCollectionFor(product);
  const collection = c ? { title: c.title, href: `/collections/${c.slug}` } : undefined;
  const related = relatedProducts(product, 4);
  const n = railNeighbours(product);
  const rail = {
    prev: { slug: n.prev.slug, name: n.prev.name },
    next: { slug: n.next.slug, name: n.next.name },
    index: n.index,
    total: n.total,
  };
  const variant = product.variants[0];
  const detail = variant.images.find((i) => i.view === "detail") ?? variant.images[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProductGroup",
    name: product.name,
    description: product.description,
    brand: { "@type": "Brand", name: "Wræc" },
    productGroupID: product.slug,
    variesBy: ["https://schema.org/color", "https://schema.org/size"],
    hasVariant: product.variants.map((v) => ({
      "@type": "Product",
      name: `${product.name} — ${colours[v.colour].name}`,
      sku: v.sku,
      color: colours[v.colour].name,
      image: v.images.map((i) => `${site.url}${i.src}`),
      offers: {
        "@type": "Offer",
        priceCurrency: "EUR",
        price: product.priceEUR,
        availability: v.available ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
        url: `${site.url}/products/${product.slug}${v.colour === variant.colour ? "" : `?colour=${v.colour}`}`,
      },
    })),
  };

  return (
    <div className="bg-ivory text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Suspense fallback={<ProductView product={product} initialColour={variant.colour} collection={collection} rail={rail} />}>
        <ProductViewWithParams product={product} collection={collection} rail={rail} />
      </Suspense>

      <section className="bg-ink text-ivory" aria-labelledby="craft-title">
        <div className="grid md:grid-cols-2">
          <ParallaxImage image={detail} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-square md:aspect-auto md:min-h-[90vh]" />
          <div className="gutter flex flex-col justify-center py-20 md:py-28 md:pl-16">
            <Reveal>
              <p className="eyebrow text-champagne">{lines[product.line].name} — In detail</p>
            </Reveal>
            <RevealText id="craft-title" text="The craft of the piece." className="display mt-6 text-[clamp(3rem,5.4vw,5.5rem)]" />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md font-serif text-2xl leading-snug font-light text-ivory/85">{product.craftsmanship}</p>
              <ul className="mt-10 grid max-w-md gap-3 border-t border-ivory/15 pt-6 text-[0.875rem] text-ivory/60">
                {product.materials.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="gutter py-24 md:py-36" aria-labelledby="related-title">
        <div className="flex items-end justify-between gap-6">
          <RevealText id="related-title" text="You may also consider" className="display text-[clamp(2.5rem,5vw,4.5rem)]" />
        </div>
        <div className="mt-12 grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-5 md:mt-16 lg:grid-cols-4 lg:gap-x-8">
          {related.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} sizes="(min-width: 1024px) 23vw, 46vw" />
          ))}
        </div>
      </section>
    </div>
  );
}

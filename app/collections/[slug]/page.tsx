import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CollectionBrowser, CollectionBrowserWithParams } from "@/components/collection/CollectionBrowser";
import { CollectionHero, ForthcomingHero } from "@/components/collection/CollectionHero";
import { ContinueExploring } from "@/components/collection/ContinueExploring";
import { Forthcoming } from "@/components/collection/Forthcoming";
import { collections, colours, getCollection, productsForCollection } from "@/lib/catalog";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return collections.filter((c) => c.published).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) return {};
  return {
    title: c.status === "forthcoming" ? `${c.title} — Forthcoming` : c.title,
    description: c.description,
    alternates: { canonical: `/collections/${c.slug}` },
    openGraph: { title: `${c.title} — Wræc`, description: c.description, images: [{ url: c.hero.src, width: c.hero.width, height: c.hero.height, alt: c.hero.alt }] },
  };
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  if (collection.status === "forthcoming") {
    return (
      <>
        <ForthcomingHero
          title={collection.title}
          kicker={collection.kicker}
          headline={collection.headline}
          hero={collection.hero}
          season={collection.forthcoming?.season ?? ""}
        />
        <Forthcoming collection={collection} />
        <ContinueExploring current={collection.slug} />
      </>
    );
  }

  const items = productsForCollection(collection);
  const colourNames = [...new Set(items.flatMap((p) => p.variants.map((v) => colours[v.colour].name)))].join(" & ");
  const browserProps = {
    products: items,
    preferredColour: collection.preferredColour,
    editorial: collection.editorial,
    word: collection.title.toUpperCase(),
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${collection.title} — Wræc`,
    description: collection.description,
    url: `${site.url}/collections/${collection.slug}`,
    hasPart: items.map((p) => ({ "@type": "Product", name: p.name, url: `${site.url}/products/${p.slug}` })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CollectionHero
        title={collection.title}
        kicker={collection.kicker}
        headline={collection.headline}
        description={collection.description}
        hero={collection.hero}
        tone={collection.tone}
        meta={`${items.length} pieces · ${colourNames}`}
      />
      <Suspense fallback={<CollectionBrowser {...browserProps} />}>
        <CollectionBrowserWithParams {...browserProps} />
      </Suspense>
      <ContinueExploring current={collection.slug} />
    </>
  );
}

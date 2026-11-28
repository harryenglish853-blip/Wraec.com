import { Suspense } from "react";
import { CollectionBrowser, CollectionBrowserWithParams } from "@/components/collection/CollectionBrowser";
import { CollectionHero, ForthcomingHero } from "@/components/collection/CollectionHero";
import { ContinueExploring } from "@/components/collection/ContinueExploring";
import { Forthcoming } from "@/components/collection/Forthcoming";
import { colours, productsForCollection } from "@/lib/catalog";
import type { Collection } from "@/lib/catalog";
import { site } from "@/lib/site";

/** The body of a collection page: live collections get the rack/grid, forthcoming ones an atelier preview. */
export function CollectionPage({ collection }: { collection: Collection }) {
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

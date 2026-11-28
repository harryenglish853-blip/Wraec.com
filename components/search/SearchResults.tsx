"use client";

import { ArrowRight } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useDeferredValue, useMemo, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { TLink } from "@/components/ui/TLink";
import { products } from "@/lib/catalog";
import { popularSearches, searchPages, searchProducts } from "@/lib/search";

function Results({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  // Follow ?q= when it changes from outside (e.g. the search overlay), without remounting.
  const [seenInitial, setSeenInitial] = useState(initialQuery);
  if (initialQuery !== seenInitial) {
    setSeenInitial(initialQuery);
    if (initialQuery.trim() !== query.trim()) setQuery(initialQuery);
  }
  const deferred = useDeferredValue(query.trim());
  const hits = useMemo(() => searchProducts(deferred), [deferred]);
  const pages = useMemo(() => searchPages(deferred), [deferred]);

  const update = (q: string) => {
    setQuery(q);
    const url = new URL(window.location.href);
    if (q.trim()) url.searchParams.set("q", q.trim());
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  };

  return (
    <div className="gutter">
      <form role="search" onSubmit={(e) => e.preventDefault()} className="border-b border-ink/20 pb-4">
        <label htmlFor="search-page-input" className="eyebrow text-gold">
          Search the house
        </label>
        <input
          id="search-page-input"
          type="search"
          value={query}
          onChange={(e) => update(e.target.value)}
          placeholder="Monogram, Loden, wordmark…"
          autoComplete="off"
          className="display mt-6 w-full bg-transparent text-5xl placeholder:text-ink/20 focus:outline-none md:text-7xl"
        />
      </form>

      {!deferred ? (
        <div className="mt-10">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <span className="eyebrow text-stone">Suggested</span>
            {popularSearches.map((s) => (
              <button key={s} type="button" onClick={() => update(s)} className="font-serif text-2xl link-draw">
                {s}
              </button>
            ))}
          </div>
          <h2 className="eyebrow mt-20 text-stone">The collection</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-8">
            {products.slice(0, 8).map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} sizes="(min-width: 1024px) 23vw, 46vw" />
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-10" aria-live="polite">
          <p className="eyebrow text-stone">
            {hits.length} {hits.length === 1 ? "piece" : "pieces"} for “{deferred}”
          </p>
          {hits.length ? (
            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-8">
              {hits.map((h, i) => (
                <ProductCard
                  key={`${h.product.slug}-${h.colour ?? ""}`}
                  product={h.product}
                  preferredColour={h.colour}
                  index={i}
                  sizes="(min-width: 1024px) 23vw, 46vw"
                />
              ))}
            </div>
          ) : (
            <p className="mt-8 max-w-xl font-serif text-3xl leading-snug">
              Nothing in the house matches that yet. Try “monogram”, “Loden” or “wordmark” — or{" "}
              <TLink href="/contact" className="link-static">
                ask a client advisor
              </TLink>
              .
            </p>
          )}
          {pages.length > 0 && (
            <div className="mt-20">
              <h2 className="eyebrow text-stone">Pages</h2>
              <ul className="mt-6 border-t border-ink/10">
                {pages.map((p) => (
                  <li key={p.href} className="border-b border-ink/10">
                    <TLink href={p.href} className="group flex items-center justify-between gap-6 py-5">
                      <span className="font-serif text-2xl">{p.title}</span>
                      <span className="eyebrow flex items-center gap-3 text-stone">
                        <span className="hidden sm:inline">{p.description}</span>
                        <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1} />
                      </span>
                    </TLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function SearchResults({ initialQuery }: { initialQuery?: string }) {
  if (initialQuery !== undefined) return <Results initialQuery={initialQuery} />;
  return <SearchResultsFromParams />;
}

function SearchResultsFromParams() {
  const params = useSearchParams();
  const q = params.get("q") ?? "";
  return <Results initialQuery={q} />;
}

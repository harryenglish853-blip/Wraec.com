"use client";

import { ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useDeferredValue, useMemo, useRef, useState } from "react";
import { beginPageTransition } from "@/components/motion/PageTransition";
import { ProductCard } from "@/components/product/ProductCard";
import { TLink } from "@/components/ui/TLink";
import { popularSearches, searchPages, searchProducts } from "@/lib/search";
import { useOverlay } from "@/lib/store/shop";
import { useDialog } from "@/lib/useDialog";
import { EASE_CURTAIN, EASE_LUXE } from "@/lib/utils";

export function SearchOverlay() {
  const { overlay, close } = useOverlay();
  const open = overlay === "search";
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const router = useRouter();
  useDialog(open, close, ref, inputRef);

  const hits = useMemo(() => searchProducts(deferred), [deferred]);
  const pages = useMemo(() => searchPages(deferred).slice(0, 3), [deferred]);
  const trimmed = deferred.trim();

  const submit = (q: string) => {
    const term = q.trim();
    if (!term) return;
    const href = `/search?q=${encodeURIComponent(term)}`;
    if (!beginPageTransition(href)) router.push(href);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="search-backdrop"
            className="fixed inset-0 z-[44] bg-ink/45 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            onClick={close}
            aria-hidden
          />
          <motion.div
            key="search-panel"
            ref={ref}
            id="site-search"
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            className="fixed inset-x-0 top-0 z-[45] max-h-[100svh] overflow-y-auto bg-ivory text-ink"
            data-lenis-prevent
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.9, ease: EASE_CURTAIN }}
          >
            <div className="gutter pt-24 pb-12 md:pt-32 md:pb-16">
              <form
                role="search"
                onSubmit={(e) => {
                  e.preventDefault();
                  submit(query);
                }}
                className="flex items-end gap-6 border-b border-ink/20 pb-4"
              >
                <label htmlFor="search-input" className="sr-only">
                  Search the house
                </label>
                <input
                  ref={inputRef}
                  id="search-input"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search the house"
                  autoComplete="off"
                  className="display w-full min-w-0 bg-transparent text-4xl placeholder:text-ink/25 focus:outline-none md:text-6xl [&::-webkit-search-cancel-button]:hidden"
                />
                {query ? (
                  <button type="button" onClick={() => setQuery("")} className="p-2" aria-label="Clear search">
                    <X className="size-5" strokeWidth={1} />
                  </button>
                ) : null}
                <button type="submit" className="eyebrow hidden shrink-0 items-center gap-2 pb-2 md:flex" aria-label="View all results">
                  Search <ArrowRight className="size-4" strokeWidth={1} />
                </button>
              </form>

              {!trimmed ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.35, ease: EASE_LUXE }}
                  className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3"
                >
                  <span className="eyebrow text-stone">Suggested</span>
                  {popularSearches.map((s) => (
                    <button key={s} type="button" onClick={() => setQuery(s)} className="font-serif text-xl link-draw md:text-2xl">
                      {s}
                    </button>
                  ))}
                </motion.div>
              ) : (
                <div className="mt-8" aria-live="polite">
                  <p className="eyebrow text-stone">
                    {hits.length} {hits.length === 1 ? "piece" : "pieces"} for “{trimmed}”
                  </p>
                  {hits.length ? (
                    <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
                      {hits.slice(0, 4).map((h, i) => (
                        <ProductCard
                          key={`${h.product.slug}-${h.colour ?? ""}`}
                          product={h.product}
                          preferredColour={h.colour}
                          index={i}
                          compact
                          sizes="(min-width: 768px) 23vw, 46vw"
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="mt-6 max-w-md font-serif text-2xl leading-snug">
                      Nothing in the house matches that yet. Try “monogram”, “Loden” or “wordmark”.
                    </p>
                  )}
                  {pages.length > 0 && (
                    <ul className="mt-10 border-t border-ink/10">
                      {pages.map((p) => (
                        <li key={p.href} className="border-b border-ink/10">
                          <TLink href={p.href} className="group flex items-center justify-between py-4">
                            <span className="font-serif text-xl">{p.title}</span>
                            <span className="eyebrow flex items-center gap-3 text-stone">
                              {p.description}
                              <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1} />
                            </span>
                          </TLink>
                        </li>
                      ))}
                    </ul>
                  )}
                  {hits.length > 4 && (
                    <button type="button" onClick={() => submit(query)} className="eyebrow link-static mt-10">
                      View all {hits.length} results
                    </button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

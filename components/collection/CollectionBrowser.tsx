"use client";

import { ChevronDown, Grid2x2, GalleryHorizontal } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { Rack } from "@/components/rack/Rack";
import { colours, lines, rackItems } from "@/lib/catalog";
import type { ColourKey, LineKey, Media, Product } from "@/lib/catalog";
import { cn, EASE_LUXE } from "@/lib/utils";

type Sort = "featured" | "price-asc" | "price-desc" | "newest";
const sorts: { value: Sort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price — low to high" },
  { value: "price-desc", label: "Price — high to low" },
  { value: "newest", label: "Newest" },
];

type Props = {
  products: Product[];
  preferredColour?: ColourKey;
  editorial?: Media & { caption: string };
  initialColour?: ColourKey | null;
  /** Word set behind the rack. */
  word?: string;
};

function Chip({ active, onClick, children, swatch }: { active: boolean; onClick: () => void; children: React.ReactNode; swatch?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "label-sm flex shrink-0 items-center gap-2.5 border px-4 py-2.5 transition-colors duration-500",
        active ? "border-ink bg-ink text-ivory" : "border-ink/15 text-ink hover:border-ink/50",
      )}
    >
      {swatch ? <span className="size-2.5 rounded-full ring-1 ring-ivory/30" style={{ background: swatch }} /> : null}
      {children}
    </button>
  );
}

/** Reads ?colour= from the URL. Rendered inside <Suspense>. */
export function CollectionBrowserWithParams(props: Omit<Props, "initialColour">) {
  const params = useSearchParams();
  const c = params.get("colour");
  const initialColour = c && c in colours ? (c as ColourKey) : null;
  return <CollectionBrowser {...props} initialColour={initialColour} />;
}

export function CollectionBrowser({ products, preferredColour, editorial, initialColour = null, word }: Props) {
  const [colour, setColour] = useState<ColourKey | null>(initialColour);
  // Follow ?colour= when it changes from outside (e.g. a link to this page), without remounting.
  const [seenInitial, setSeenInitial] = useState(initialColour);
  if (initialColour !== seenInitial) {
    setSeenInitial(initialColour);
    setColour(initialColour);
  }
  const [view, setView] = useState<"rack" | "grid">("rack");
  const [line, setLine] = useState<LineKey | null>(null);
  const [sort, setSort] = useState<Sort>("featured");

  const availableColours = useMemo(
    () => (Object.keys(colours) as ColourKey[]).filter((c) => products.some((p) => p.variants.some((v) => v.colour === c))),
    [products],
  );
  const availableLines = useMemo(
    () => (Object.keys(lines) as LineKey[]).filter((l) => products.some((p) => p.line === l)),
    [products],
  );

  const visible = useMemo(() => {
    const list = products.filter(
      (p) => (!colour || p.variants.some((v) => v.colour === colour)) && (!line || p.line === line),
    );
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
    else if (sort === "price-desc") sorted.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    else if (sort === "newest") sorted.sort((a, b) => b.releasedAt.localeCompare(a.releasedAt) || a.rank - b.rank);
    else sorted.sort((a, b) => a.rank - b.rank);
    return sorted;
  }, [products, colour, line, sort]);

  const updateColour = (c: ColourKey | null) => {
    setColour(c);
    const url = new URL(window.location.href);
    if (c) url.searchParams.set("colour", c);
    else url.searchParams.delete("colour");
    window.history.replaceState(null, "", url);
  };

  const filtered = Boolean(colour || line);
  const showEditorial = editorial && !filtered && visible.length > 4;

  return (
    <section id="pieces" className="gutter scroll-mt-24 bg-ivory pt-14 pb-28 text-ink md:pt-20 md:pb-40" aria-label="Pieces">
      <div className="flex flex-col gap-6 border-b border-ink/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-5 flex items-center gap-2 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label="Filter pieces">
          <Chip active={!colour} onClick={() => updateColour(null)}>
            All colours
          </Chip>
          {availableColours.map((c) => (
            <Chip key={c} active={colour === c} onClick={() => updateColour(colour === c ? null : c)} swatch={colours[c].hex}>
              {colours[c].name}
            </Chip>
          ))}
          {availableLines.length > 1 && (
            <>
              <span className="mx-3 h-5 w-px shrink-0 bg-ink/15" aria-hidden />
              {availableLines.map((l) => (
                <Chip key={l} active={line === l} onClick={() => setLine(line === l ? null : l)}>
                  {lines[l].name}
                </Chip>
              ))}
            </>
          )}
        </div>
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-1 border border-ink/15 p-1" role="group" aria-label="View">
            {(
              [
                ["rack", "Rack", GalleryHorizontal],
                ["grid", "Grid", Grid2x2],
              ] as const
            ).map(([v, label, Icon]) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => setView(v)}
                className={cn(
                  "label-sm flex items-center gap-2 px-3 py-1.5 transition-colors duration-500",
                  view === v ? "bg-ink text-ivory" : "text-ink/60 hover:text-ink",
                )}
              >
                <Icon className="size-3.5" strokeWidth={1.25} aria-hidden />
                {label}
              </button>
            ))}
          </div>
          <p className="label-sm whitespace-nowrap text-stone" aria-live="polite">
            {visible.length} {visible.length === 1 ? "piece" : "pieces"}
          </p>
          <label className="relative flex items-center gap-3">
            <span className="label-sm text-stone">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="label-sm appearance-none border-b border-ink/25 bg-transparent py-1.5 pr-6 focus:border-ink focus:outline-none"
            >
              {sorts.filter((s) => !s.value.startsWith("price") || products.every((p) => p.price != null)).map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-0 size-3" strokeWidth={1.25} />
          </label>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="py-32 text-center">
          <p className="font-serif text-3xl">No pieces match this selection.</p>
          <button
            type="button"
            className="eyebrow link-static mt-6"
            onClick={() => {
              updateColour(null);
              setLine(null);
            }}
          >
            Clear filters
          </button>
        </div>
      ) : view === "rack" ? (
        <div className="-mx-5 mt-12 md:-mx-10 md:mt-16 xl:-mx-14">
          <Rack key={`${colour ?? "all"}-${line ?? "all"}-${sort}`} items={rackItems(visible, colour, true)} word={word} />
        </div>
      ) : (
        <motion.div layout className="mt-12 grid grid-flow-row-dense grid-cols-2 gap-x-3 gap-y-14 sm:gap-x-5 md:mt-16 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-20">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p, i) => {
              const items = [
                <motion.div
                  key={p.slug}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: EASE_LUXE }}
                >
                  <ProductCard product={p} preferredColour={colour ?? preferredColour} index={i} key={`${p.slug}-${colour ?? ""}`} />
                </motion.div>,
              ];
              if (showEditorial && i === 2) {
                items.push(
                  <motion.figure
                    key="editorial"
                    layout
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1.3, ease: EASE_LUXE }}
                    className="col-span-2 lg:col-span-3"
                  >
                    <div className="grid items-center gap-8 bg-ink text-ivory md:grid-cols-2">
                      <div className="relative aspect-square overflow-hidden md:aspect-[5/4]">
                        <Image src={editorial.src} alt={editorial.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                      </div>
                      <figcaption className="px-6 pb-10 md:px-14 md:pb-0">
                        <span className="font-serif text-5xl font-light text-gold">Æ</span>
                        <p className="display mt-6 text-4xl leading-tight md:text-6xl">{editorial.caption}</p>
                      </figcaption>
                    </div>
                  </motion.figure>,
                );
              }
              return items;
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}

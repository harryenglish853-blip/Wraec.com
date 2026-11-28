"use client";

import { ArrowLeft, ArrowRight, Check, Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { scrollToTop } from "@/components/motion/SmoothScroll";
import { HangingGarment } from "@/components/rack/HangingGarment";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Price } from "@/components/ui/Price";
import { TLink } from "@/components/ui/TLink";
import { DeliveryNote } from "@/components/ui/DeliveryNote";
import { WishlistButton } from "@/components/ui/WishlistButton";
import { colours, cutoutFor, getProduct, getVariant, hasColour, lines, stageTone, stageWord } from "@/lib/catalog";
import type { ColourKey, Product, Size } from "@/lib/catalog";
import { site } from "@/lib/site";
import { useRegisterHeaderTone } from "@/lib/store/headerTone";
import { setRailMove, takeRailMove } from "@/lib/store/rail";
import { markAdded, useCart, useOverlay } from "@/lib/store/shop";
import { cn, EASE_LUXE, pad } from "@/lib/utils";
import { Lightbox } from "./Lightbox";
import { SizeGuide } from "./SizeGuide";

const VIEW_LABELS: Record<string, string> = {
  front: "Front",
  back: "Back",
  "three-quarter": "Three-quarter",
  detail: "Detail",
  macro: "Detail",
  collar: "Collar & label",
  label: "Label",
  hem: "Hem",
  campaign: "Campaign",
};

/** Shared by the stage garment and its neighbours so the rail reuses cached images. */
const GARMENT_SIZES = "(min-width: 768px) 46vw, 90vw";

type Neighbour = { slug: string; name: string };
type Props = {
  product: Product;
  initialColour: ColourKey;
  collection?: { title: string; href: string };
  rail: { prev: Neighbour; next: Neighbour; index: number; total: number };
};

/** Reads ?colour= from the URL. Rendered inside <Suspense>. */
export function ProductViewWithParams(props: Omit<Props, "initialColour">) {
  const params = useSearchParams();
  const c = params.get("colour");
  const colour = c && hasColour(props.product, c as ColourKey) ? (c as ColourKey) : props.product.variants[0].colour;
  return <ProductView {...props} initialColour={colour} />;
}

function Peek({ slug, side, onGo }: { slug: string; side: "prev" | "next"; onGo: (dir: 1 | -1) => void }) {
  const p = getProduct(slug)!;
  const cutout = cutoutFor(p, p.variants[0].colour);
  return (
    <Link
      href={`/products/${slug}`}
      scroll={false}
      onClick={() => onGo(side === "next" ? 1 : -1)}
      aria-label={`${side === "next" ? "Next" : "Previous"} piece: ${p.name}`}
      className={cn(
        "group absolute top-28 hidden opacity-35 transition-opacity duration-700 ease-luxe hover:opacity-80 md:block",
        side === "prev" ? "left-0 -translate-x-[62%]" : "right-0 translate-x-[70%]",
      )}
    >
      <HangingGarment cutout={cutout} height="min(46svh, 500px)" sizes={GARMENT_SIZES} turn={false} seed={side === "next" ? 7 : 3} />
    </Link>
  );
}

export function ProductView({ product, initialColour, collection, rail }: Props) {
  const reduce = useReducedMotion();
  const router = useRouter();
  const [colour, setColour] = useState<ColourKey>(initialColour);
  const [seenInitial, setSeenInitial] = useState(initialColour);
  if (initialColour !== seenInitial) {
    setSeenInitial(initialColour);
    setColour(initialColour);
  }
  const [size, setSize] = useState<Size | null>(null);
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(0);
  const [added, setAdded] = useState(false);
  const [guide, setGuide] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [showBar, setShowBar] = useState(false);
  const [arrival] = useState(() => (typeof window === "undefined" ? null : takeRailMove(product.slug)));
  const cart = useCart();
  const { open, overlay } = useOverlay();
  const buyRef = useRef<HTMLDivElement>(null);
  const sizesRef = useRef<HTMLFieldSetElement>(null);

  const variant = getVariant(product, colour);
  const images = variant.images;
  const tone = stageTone(product, colour);
  const cutout = cutoutFor(product, colour);
  const light = tone.text === "light";
  useRegisterHeaderTone(light ? "light" : "dark");

  // Arriving along the rail: begin at the top of the new stage.
  useEffect(() => {
    if (arrival && window.scrollY > 0) scrollToTop();
  }, [arrival]);

  // Mobile purchase bar appears once the main button scrolls away.
  useEffect(() => {
    const el = buyRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setShowBar(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(false), 2400);
    return () => window.clearTimeout(t);
  }, [added]);

  const go = (dir: 1 | -1) => setRailMove(dir, tone.background, dir === 1 ? rail.next.slug : rail.prev.slug);

  // ← / → travel along the rail.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (overlay || lightbox !== null || guide || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable=true]")) return;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const dir = e.key === "ArrowRight" ? 1 : -1;
      setRailMove(dir, tone.background, dir === 1 ? rail.next.slug : rail.prev.slug);
      router.push(`/products/${dir === 1 ? rail.next.slug : rail.prev.slug}`, { scroll: false });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [overlay, lightbox, guide, router, rail, tone.background]);

  function chooseColour(c: ColourKey) {
    setColour(c);
    const url = new URL(window.location.href);
    if (c === product.variants[0].colour) url.searchParams.delete("colour");
    else url.searchParams.set("colour", c);
    window.history.replaceState(null, "", url);
  }

  function addToBag() {
    if (!size) {
      setError(true);
      setShake((n) => n + 1);
      sizesRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const id = cart.add(product.slug, colour, size);
    markAdded(id);
    setAdded(true);
    window.setTimeout(() => open("bag"), 350);
  }

  const details = [
    {
      title: "The Piece",
      content: (
        <>
          <p>{product.description}</p>
          <ul className="mt-5 space-y-2">
            {product.details.map((d) => (
              <li key={d} className="flex gap-3">
                <span className="mt-[0.6em] h-px w-3 shrink-0 bg-current/50" />
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[0.8125rem] text-stone">Reference {variant.sku}</p>
        </>
      ),
    },
    {
      title: "Fit & Size",
      content: (
        <>
          <p>{product.fit}</p>
          <button type="button" onClick={() => setGuide(true)} className="eyebrow link-static mt-4 text-ink">
            View the size guide
          </button>
        </>
      ),
    },
    {
      title: "Materials & Craftsmanship",
      content: (
        <>
          <ul className="space-y-2">
            {product.materials.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <p className="mt-5">{product.craftsmanship}</p>
        </>
      ),
    },
    {
      title: "Care",
      content: (
        <ul className="space-y-2">
          {product.care.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      ),
    },
    {
      title: "Shipping & Returns",
      content: (
        <>
          <p>
            Complimentary express shipping on every order, delivered in the house&apos;s signature packaging. Returns and
            exchanges are complimentary within {site.shipping.returnDays} days of delivery.
          </p>
          <TLink href="/client-services/shipping-returns" className="eyebrow link-static mt-4 inline-block text-ink">
            Shipping & Returns
          </TLink>
        </>
      ),
    },
  ];

  const enterX = arrival && !reduce ? `${arrival.dir * 60}vw` : 0;
  const line = light ? "border-ivory/20" : "border-ink/15";
  const muted = light ? "text-ivory/60" : "text-ink/55";

  return (
    <>
      {/* ------------------------------------------------------------ Stage */}
      <section
        className={cn("relative overflow-hidden transition-[background] duration-1000", light ? "text-ivory" : "text-ink")}
        style={{ background: tone.background }}
        aria-label={`${product.name} — ${colours[colour].name}`}
      >
        {arrival && !reduce && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10"
            style={{ background: arrival.from }}
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: EASE_LUXE }}
          />
        )}

        {/* The piece's word, set enormous behind it */}
        <motion.p
          aria-hidden
          key={stageWord(product)}
          initial={{ opacity: 0, x: arrival ? `${arrival.dir * 25}vw` : 0 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.6, ease: EASE_LUXE }}
          className={cn(
            "pointer-events-none absolute top-[34svh] left-[-1vw] font-serif text-[clamp(7rem,26vw,26rem)] leading-none font-light whitespace-nowrap uppercase select-none md:top-[46%] md:-translate-y-1/2",
            light ? "text-ivory/[0.07]" : "text-ink/[0.07]",
          )}
        >
          {stageWord(product)}
        </motion.p>

        {/* The rail */}
        <span aria-hidden className={cn("absolute inset-x-0 top-[calc(5.5rem+min(46svh,500px)*0.016)] h-px md:top-[calc(7rem+min(64svh,700px)*0.016)]", light ? "bg-ivory/25" : "bg-ink/20")} />

        <Peek slug={rail.prev.slug} side="prev" onGo={go} />
        <Peek slug={rail.next.slug} side="next" onGo={go} />

        <div className="gutter relative grid pt-[5.5rem] md:min-h-[100svh] md:grid-cols-12 md:gap-x-8 md:pt-28">
          {/* Garment */}
          <div className="flex justify-center md:col-span-7 md:pb-16">
            <motion.div
              key={colour}
              initial={arrival ? { x: enterX, opacity: 1 } : { opacity: 0, y: -24 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={arrival ? { type: "spring", stiffness: 55, damping: 16, mass: 1.1 } : { duration: 1.2, ease: EASE_LUXE }}
              drag={reduce ? false : "x"}
              dragSnapToOrigin
              dragElastic={0.35}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) < 90) return;
                const dir = info.offset.x < 0 ? 1 : -1;
                go(dir);
                router.push(`/products/${dir === 1 ? rail.next.slug : rail.prev.slug}`, { scroll: false });
              }}
              className="cursor-grab touch-pan-y active:cursor-grabbing"
            >
              <HangingGarment
                cutout={cutout}
                height="var(--stage-h)"
                className="[--stage-h:min(46svh,440px)] md:[--stage-h:min(64svh,700px)]"
                sizes={GARMENT_SIZES}
                preload
                seed={rail.index + 3}
                arrival={arrival ? -arrival.dir * 9 : 0}
              />
            </motion.div>
          </div>

          {/* Purchase panel */}
          <div className="pb-14 md:col-span-4 md:col-start-9 md:self-center md:pb-0">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: arrival ? 0.35 : 0.15, ease: EASE_LUXE }}
            >
              <nav aria-label="Breadcrumb" className={cn("label-sm", muted)}>
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <TLink href="/" className="link-draw inline-flex items-center gap-2">
                      <ArrowLeft className="size-3" strokeWidth={1.25} /> The Rack
                    </TLink>
                  </li>
                  {collection && (
                    <>
                      <li aria-hidden>/</li>
                      <li>
                        <TLink href={collection.href} className="link-draw">
                          {collection.title}
                        </TLink>
                      </li>
                    </>
                  )}
                </ol>
              </nav>

              <p className={cn("eyebrow mt-8", light ? "text-champagne" : "text-ink/60")}>
                {lines[product.line].name} · Collection 001
              </p>
              <h1 className="display mt-4 text-[clamp(2.75rem,4.2vw,4.25rem)] leading-[0.98]">{product.name}</h1>
              <Price usd={product.price} code className="mt-4 block text-lg tracking-wide" />
              <p className={cn("mt-5 font-serif text-xl leading-snug italic", light ? "text-ivory/75" : "text-ink/70")}>
                {product.tagline}
              </p>

              <fieldset className="mt-8">
                <legend className="eyebrow">
                  Colour — <span className={muted}>{colours[colour].name}</span>
                </legend>
                <div className="mt-3 flex gap-3">
                  {product.variants.map((v) => (
                    <button
                      key={v.colour}
                      type="button"
                      onClick={() => chooseColour(v.colour)}
                      aria-pressed={v.colour === colour}
                      aria-label={colours[v.colour].name}
                      className={cn(
                        "size-9 rounded-full ring-offset-4 transition-shadow duration-500",
                        light ? "ring-offset-transparent" : "ring-offset-transparent",
                        v.colour === colour ? (light ? "ring-1 ring-ivory" : "ring-1 ring-ink") : "ring-1 ring-transparent hover:ring-current/40",
                      )}
                      style={{ background: colours[v.colour].hex, boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.12)" }}
                    />
                  ))}
                </div>
              </fieldset>

              <fieldset ref={sizesRef} className="mt-8">
                <div className="flex items-center justify-between">
                  <legend className="eyebrow">Size {size ? <span className={muted}>— {size}</span> : null}</legend>
                  <button type="button" onClick={() => setGuide(true)} className={cn("label-sm link-static", muted)}>
                    Size guide
                  </button>
                </div>
                <div key={shake} className={cn("mt-3 grid grid-cols-6 gap-1.5", shake > 0 && "animate-shake")}>
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setSize(s);
                        setError(false);
                      }}
                      aria-pressed={size === s}
                      className={cn(
                        "h-11 border text-[0.75rem] tracking-[0.12em] transition-colors duration-500",
                        size === s
                          ? light
                            ? "border-ivory bg-ivory text-ink"
                            : "border-ink bg-ink text-ivory"
                          : error
                            ? "border-[#c4775f]"
                            : light
                              ? "border-ivory/25 hover:border-ivory"
                              : "border-ink/20 hover:border-ink",
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <p aria-live="polite" className={cn("mt-2 min-h-5 text-[0.8125rem]", light ? "text-[#f0b8a6]" : "text-[#8a2f22]")}>
                  {error ? "Please select your size." : ""}
                </p>
              </fieldset>

              <div ref={buyRef} className="mt-2 flex items-stretch gap-2">
                <Button onClick={addToBag} variant={light ? "light" : "dark"} className="flex-1">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={added ? "added" : "add"}
                      className="inline-flex items-center gap-3"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.4, ease: EASE_LUXE }}
                    >
                      {added ? (
                        <>
                          <Check className="size-4" strokeWidth={1.25} /> Added to Bag
                        </>
                      ) : (
                        <>
                          <Plus className="size-4" strokeWidth={1.25} /> Add to Bag
                        </>
                      )}
                    </motion.span>
                  </AnimatePresence>
                </Button>
                <div className={cn("grid w-13 place-items-center border", line)}>
                  <WishlistButton slug={product.slug} colour={colour} name={product.name} />
                </div>
              </div>
              <DeliveryNote className={cn("mt-5 text-[0.8125rem]", muted)} />
            </motion.div>
          </div>
        </div>

        {/* Along the rail */}
        <div className={cn("gutter relative flex items-center justify-between gap-6 border-t py-5 md:absolute md:inset-x-0 md:bottom-0 md:border-t-0", line)}>
          <Link
            href={`/products/${rail.prev.slug}`}
            scroll={false}
            onClick={() => go(-1)}
            className="label-sm group flex min-w-0 items-center gap-3"
            aria-label={`Previous piece: ${rail.prev.name}`}
          >
            <ArrowLeft className="size-4 shrink-0 transition-transform duration-500 group-hover:-translate-x-1" strokeWidth={1} />
            <span className="truncate">{rail.prev.name}</span>
          </Link>
          <span className={cn("label-sm hidden tabular-nums sm:block", muted)}>
            {pad(rail.index + 1)} / {pad(rail.total)} — {light ? "Drag or use ← →" : "Drag or use ← →"}
          </span>
          <Link
            href={`/products/${rail.next.slug}`}
            scroll={false}
            onClick={() => go(1)}
            className="label-sm group flex min-w-0 items-center gap-3 text-right"
            aria-label={`Next piece: ${rail.next.name}`}
          >
            <span className="truncate">{rail.next.name}</span>
            <ArrowRight className="size-4 shrink-0 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1} />
          </Link>
        </div>
      </section>

      {/* ------------------------------------------------------- In detail */}
      <section className="gutter grid gap-14 bg-ivory py-20 text-ink md:grid-cols-12 md:gap-x-8 md:py-28" aria-labelledby="detail-title">
        <div className="md:col-span-7">
          <p className="eyebrow text-gold">In detail</p>
          <h2 id="detail-title" className="display mt-4 text-4xl md:text-5xl">
            Studied up close.
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-2">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setLightbox(i)}
                className={cn(
                  "group relative cursor-zoom-in overflow-hidden bg-studio",
                  i === 0
                    ? "col-span-2 aspect-[4/3]"
                    : i === images.length - 1 && images.length % 2 === 0
                      ? "col-span-2 aspect-[2/1]"
                      : "aspect-square",
                )}
                aria-label={`View image ${i + 1} of ${images.length} full screen`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes={i === 0 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 29vw, 50vw"}
                  quality={90}
                  className="object-cover transition-transform duration-[2000ms] ease-luxe group-hover:scale-[1.04]"
                  style={img.focus ? { objectPosition: img.focus } : undefined}
                />
                <span className="label-sm absolute bottom-4 left-4 text-ivory/70">
                  {pad(i + 1)} — {VIEW_LABELS[img.view ?? "front"]}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <div className="md:sticky md:top-28">
            <p className="font-serif text-2xl leading-snug">{product.description}</p>
            <div className="mt-10">
              <Accordion items={details} />
            </div>
            <p className="mt-8 text-[0.8125rem] text-graphite">
              Need guidance?{" "}
              <TLink href="/contact" className="link-static text-ink">
                Contact a client advisor
              </TLink>
            </p>
          </div>
        </div>
      </section>

      {/* Mobile purchase bar */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-4 border-t border-ink/10 bg-ivory/95 px-5 py-3 text-ink backdrop-blur md:hidden"
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.6, ease: EASE_LUXE }}
          >
            <div className="min-w-0 flex-1">
              <p className="truncate font-serif text-lg leading-tight">{product.name}</p>
              <p className="text-[0.75rem] text-graphite">
                {colours[colour].name} · {size ? `Size ${size}` : "Select size"}
                {product.price != null ? (
                  <>
                    {" · "}
                    <Price usd={product.price} />
                  </>
                ) : null}
              </p>
            </div>
            <Button onClick={addToBag} className="min-h-11 px-6">
              {size ? "Add to Bag" : "Select Size"}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <SizeGuide open={guide} onClose={() => setGuide(false)} />
      <Lightbox images={images} index={lightbox} onClose={() => setLightbox(null)} onIndex={setLightbox} />
    </>
  );
}

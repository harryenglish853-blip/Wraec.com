"use client";

import { Check, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Price } from "@/components/ui/Price";
import { TLink } from "@/components/ui/TLink";
import { WishlistButton } from "@/components/ui/WishlistButton";
import { colours, getVariant, hasColour, lines } from "@/lib/catalog";
import type { ColourKey, Product, Size } from "@/lib/catalog";
import { site } from "@/lib/site";
import { markAdded, useCart, useOverlay } from "@/lib/store/shop";
import { cn, EASE_LUXE, pad } from "@/lib/utils";
import { Lightbox } from "./Lightbox";
import { SizeGuide } from "./SizeGuide";

type Props = { product: Product; initialColour: ColourKey; collection?: { title: string; href: string } };

/** Reads ?colour= from the URL. Rendered inside <Suspense>. */
export function ProductViewWithParams(props: Omit<Props, "initialColour">) {
  const params = useSearchParams();
  const c = params.get("colour");
  const colour = c && hasColour(props.product, c as ColourKey) ? (c as ColourKey) : props.product.variants[0].colour;
  return <ProductView key={colour} {...props} initialColour={colour} />;
}

export function ProductView({ product, initialColour, collection }: Props) {
  const [colour, setColour] = useState<ColourKey>(initialColour);
  const [size, setSize] = useState<Size | null>(null);
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(0);
  const [added, setAdded] = useState(false);
  const [guide, setGuide] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [slide, setSlide] = useState(0);
  const [showBar, setShowBar] = useState(false);
  const cart = useCart();
  const { open } = useOverlay();
  const buyRef = useRef<HTMLDivElement>(null);
  const sizesRef = useRef<HTMLFieldSetElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const variant = getVariant(product, colour);
  const images = variant.images;

  // Mobile sticky purchase bar appears once the main button scrolls away.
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

  function chooseColour(c: ColourKey) {
    setColour(c);
    setSlide(0);
    scroller.current?.scrollTo({ left: 0 });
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

  return (
    <>
      <div className="lg:grid lg:grid-cols-12">
        {/* Gallery */}
        <div className="lg:col-span-7">
          {/* Mobile: swipe carousel */}
          <div className="relative lg:hidden">
            <div
              ref={scroller}
              className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
              onScroll={(e) => {
                const el = e.currentTarget;
                setSlide(Math.round(el.scrollLeft / el.clientWidth));
              }}
            >
              {images.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  className="relative aspect-square w-full shrink-0 snap-start bg-studio"
                  onClick={() => setLightbox(i)}
                  aria-label={`View image ${i + 1} of ${images.length} full screen`}
                >
                  <Image src={img.src} alt={img.alt} fill sizes="100vw" preload={i === 0} className="object-cover" />
                </button>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-4 flex items-center justify-center gap-2">
              {images.map((img, i) => (
                <span key={img.src} className={cn("h-px transition-all duration-500", i === slide ? "w-8 bg-ivory" : "w-4 bg-ivory/40")} />
              ))}
            </div>
          </div>

          {/* Desktop: editorial stack */}
          <div className="hidden gap-2 lg:grid">
            {images.map((img, i) => (
              <motion.button
                key={img.src}
                type="button"
                onClick={() => setLightbox(i)}
                className="group relative aspect-square w-full cursor-zoom-in overflow-hidden bg-studio"
                aria-label={`View image ${i + 1} of ${images.length} full screen`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: i * 0.1, ease: EASE_LUXE }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="58vw"
                  quality={90}
                  preload={i === 0}
                  className="object-cover transition-transform duration-[2000ms] ease-luxe group-hover:scale-[1.03]"
                />
                <span className="label-sm absolute bottom-5 left-5 text-ivory/60">
                  {pad(i + 1)} — {img.view === "detail" ? "Detail" : img.view === "collar" ? "Collar & label" : img.view === "back" ? "Back" : "Front"}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Purchase panel */}
        <div className="gutter lg:col-span-5 lg:pl-12 xl:pl-20">
          <div className="pt-10 pb-16 lg:sticky lg:top-24 lg:pt-14">
            <nav aria-label="Breadcrumb" className="label-sm text-stone">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <TLink href="/" className="link-draw">
                    Home
                  </TLink>
                </li>
                <li aria-hidden>/</li>
                {collection && (
                  <>
                    <li>
                      <TLink href={collection.href} className="link-draw">
                        {collection.title}
                      </TLink>
                    </li>
                    <li aria-hidden>/</li>
                  </>
                )}
                <li aria-current="page" className="text-ink">
                  {product.name}
                </li>
              </ol>
            </nav>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: EASE_LUXE }}>
              <p className="eyebrow mt-10 text-gold">{lines[product.line].name} · Collection 001</p>
              <h1 className="display mt-4 text-[clamp(2.75rem,4.4vw,4.25rem)] leading-[0.98]">{product.name}</h1>
              <Price eur={product.priceEUR} className="mt-5 block text-lg tracking-wide" />
              <p className="mt-6 font-serif text-xl leading-snug italic text-graphite">{product.tagline}</p>
            </motion.div>

            {/* Colour */}
            <fieldset className="mt-10">
              <legend className="eyebrow">
                Colour — <span className="text-graphite">{colours[colour].name}</span>
              </legend>
              <div className="mt-4 flex gap-3">
                {product.variants.map((v) => (
                  <button
                    key={v.colour}
                    type="button"
                    onClick={() => chooseColour(v.colour)}
                    aria-pressed={v.colour === colour}
                    aria-label={colours[v.colour].name}
                    className={cn(
                      "relative size-16 overflow-hidden bg-studio ring-offset-2 ring-offset-ivory transition-shadow duration-500",
                      v.colour === colour ? "ring-1 ring-ink" : "ring-1 ring-transparent hover:ring-ink/30",
                    )}
                  >
                    <Image src={v.images[0].src} alt="" fill sizes="64px" className="object-cover" />
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Size */}
            <fieldset ref={sizesRef} className="mt-10">
              <div className="flex items-center justify-between">
                <legend className="eyebrow">
                  Size {size ? <span className="text-graphite">— {size}</span> : null}
                </legend>
                <button type="button" onClick={() => setGuide(true)} className="label-sm link-static text-graphite">
                  Size guide
                </button>
              </div>
              <div key={shake} className={cn("mt-4 grid grid-cols-6 gap-2", shake > 0 && "animate-shake")}>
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
                      "h-12 border text-[0.75rem] tracking-[0.12em] transition-colors duration-500",
                      size === s ? "border-ink bg-ink text-ivory" : error ? "border-[#8a2f22]/50" : "border-ink/15 hover:border-ink",
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p aria-live="polite" className="mt-3 min-h-5 text-[0.8125rem] text-[#8a2f22]">
                {error ? "Please select your size." : ""}
              </p>
            </fieldset>

            <div ref={buyRef} className="mt-3 flex items-stretch gap-3">
              <Button onClick={addToBag} className="flex-1" aria-live="polite">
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
              <div className="grid w-14 place-items-center border border-ink/15">
                <WishlistButton slug={product.slug} colour={colour} name={product.name} />
              </div>
            </div>

            <ul className="mt-8 space-y-2.5 text-[0.8125rem] text-graphite">
              <li>Complimentary express shipping and returns</li>
              <li>Presented in the house&apos;s signature packaging</li>
              <li>
                Need guidance?{" "}
                <TLink href="/contact" className="link-static text-ink">
                  Contact a client advisor
                </TLink>
              </li>
            </ul>

            <div className="mt-10">
              <Accordion items={details} defaultOpen={0} />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky purchase bar */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-4 border-t border-ink/10 bg-ivory/95 px-5 py-3 backdrop-blur lg:hidden"
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.6, ease: EASE_LUXE }}
          >
            <div className="min-w-0 flex-1">
              <p className="truncate font-serif text-lg leading-tight">{product.name}</p>
              <p className="text-[0.75rem] text-graphite">
                {colours[colour].name} · {size ? `Size ${size}` : "Select size"} · <Price eur={product.priceEUR} />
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

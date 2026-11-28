"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { Price } from "@/components/ui/Price";
import { TLink } from "@/components/ui/TLink";
import { colours, products } from "@/lib/catalog";
import { pad } from "@/lib/utils";

const signature = products.filter((p) => p.line === "signature").sort((a, b) => a.rank - b.rank);

function Panel({ index }: { index: number }) {
  const product = signature[index];
  const v = product.variants[0];
  const img = v.images[0];
  return (
    <TLink href={`/products/${product.slug}`} className="group block w-[78vw] shrink-0 snap-start sm:w-[46vw] md:w-[min(44vh,34vw)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-studio">
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes="(min-width: 768px) 34vw, 78vw"
          className="object-cover transition-transform duration-[2000ms] ease-luxe group-hover:scale-[1.05]"
          style={{ objectPosition: img.focus }}
        />
        <span className="label-sm absolute top-5 left-5 text-ivory/60">{pad(index + 1)}</span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl leading-tight link-draw">{product.name}</h3>
          <p className="mt-1.5 text-[0.8125rem] text-ivory/50">
            {product.variants.map((x) => colours[x.colour].name).join(" · ")}
          </p>
        </div>
        <Price eur={product.priceEUR} className="pt-1 text-[0.8125rem] text-ivory/80" />
      </div>
    </TLink>
  );
}

function Intro({ className }: { className?: string }) {
  return (
    <div className={className ?? "flex w-[34vw] shrink-0 flex-col justify-end pr-10"}>
      <Reveal>
        <p className="eyebrow text-champagne">Signature Æ</p>
      </Reveal>
      <RevealText text="The monogram, in four acts." className="display mt-6 text-[clamp(3rem,5.6vw,5.5rem)]" />
      <Reveal delay={0.2}>
        <p className="mt-8 max-w-sm text-[0.9375rem] leading-relaxed text-ivory/65">
          From a single emblem at the heart to a grand Æ carried across the shoulders — the pieces that bear the house
          mark.
        </p>
      </Reveal>
    </div>
  );
}

function Outro() {
  return (
    <div className="flex w-[70vw] shrink-0 snap-start flex-col items-start justify-end sm:w-[40vw] md:w-[26vw]">
      <span className="font-serif text-[9rem] leading-none font-light text-gold/80">Æ</span>
      <LinkButton href="/collections/signature" variant="outline-light" className="mt-8">
        View Signature Æ
      </LinkButton>
    </div>
  );
}

/**
 * On desktop the section pins and the gallery travels horizontally with the
 * vertical scroll. On touch devices it becomes a native swipe carousel.
 */
export function SignatureGallery() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    const measure = () => {
      const isPinned = mq.matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setPinned(isPinned);
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => -v * distance);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={section}
      className="relative bg-noir text-ivory"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
      aria-label="Signature Æ collection"
    >
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-24"}>
        {!pinned && <Intro className="gutter mb-14 max-w-xl" />}
        <motion.div
          ref={track}
          style={pinned ? { x } : undefined}
          className={
            pinned
              ? "gutter flex w-max items-end gap-[4vw] will-change-transform"
              : "gutter no-scrollbar flex snap-x snap-mandatory items-end gap-6 overflow-x-auto scroll-px-5"
          }
        >
          {pinned && <Intro />}
          {signature.map((p, i) => (
            <Panel key={p.slug} index={i} />
          ))}
          <Outro />
        </motion.div>
        {pinned && (
          <div className="gutter absolute inset-x-0 bottom-10 flex items-center gap-6">
            <span className="label-sm text-ivory/40">Signature Æ</span>
            <span className="relative h-px flex-1 bg-ivory/10">
              <motion.span className="absolute inset-y-0 left-0 bg-champagne/70" style={{ width: progress }} />
            </span>
            <span className="label-sm text-ivory/40">{pad(signature.length)} pieces</span>
          </div>
        )}
      </div>
    </section>
  );
}

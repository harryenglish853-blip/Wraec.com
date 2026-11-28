"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, useVelocity } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Price } from "@/components/ui/Price";
import { TLink } from "@/components/ui/TLink";
import { colours, cutoutFor, productHref } from "@/lib/catalog";
import type { ColourKey, Product } from "@/lib/catalog";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { cn, EASE_LUXE, pad } from "@/lib/utils";
import { HangingGarment } from "./HangingGarment";

export type RackItem = { product: Product; colour: ColourKey; key: string };

type Props = {
  items: RackItem[];
  /** Huge word set behind the rail. */
  word?: string;
  /** Text colour family of the surface the rack sits on. */
  tone?: "dark" | "light";
  /** Garment height, as CSS lengths for mobile and desktop. */
  height?: { base: string; md: string };
  /** Play the entrance (garments drop onto the rail) once this is true. */
  play?: boolean;
  className?: string;
  /** Show the drag hint, counter and progress beneath the rack. */
  controls?: boolean;
  preloadFirst?: number;
};

/**
 * The Rack — the collection hung on a single rail. Drag (or swipe, or scroll
 * sideways) to move along it; garments swing with the motion of the rail,
 * turn on their hangers under the cursor, and open their own stage on click.
 */
export function Rack({
  items,
  word = "WRÆC",
  tone = "dark",
  height = { base: "min(38svh, 340px)", md: "min(40svh, 460px)" },
  play = true,
  className,
  controls = true,
  preloadFirst = 0,
}: Props) {
  const reduce = useReducedMotion();
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const velocity = useVelocity(x);
  const [min, setMin] = useState(0);
  const [active, setActive] = useState(0);
  const moved = useRef(0);
  const touch = useMediaQuery("(pointer: coarse)");

  const wordX = useTransform(x, (v) => v * 0.18);
  const progress = useTransform(x, (v) => (min < 0 ? Math.min(1, Math.max(0, v / min)) : 0));

  const measure = useCallback(() => {
    const vp = viewport.current;
    const tr = track.current;
    if (!vp || !tr) return;
    const m = Math.min(0, vp.clientWidth - tr.scrollWidth);
    setMin(m);
    if (x.get() < m) x.set(m);
  }, [x]);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (viewport.current) ro.observe(viewport.current);
    if (track.current) ro.observe(track.current);
    return () => ro.disconnect();
  }, [measure, items.length]);

  // Horizontal trackpad / shift-wheel moves the rail; vertical wheel still scrolls the page.
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (!dx) return;
      e.preventDefault();
      x.stop();
      x.set(Math.max(min, Math.min(0, x.get() - dx)));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [min, x]);

  const centreIndex = useCallback(
    (value: number) => {
      const tr = track.current;
      const vp = viewport.current;
      if (!tr || !vp) return 0;
      const centre = -value + vp.clientWidth / 2;
      const lis = Array.from(tr.children) as HTMLElement[];
      let best = 0;
      let dist = Infinity;
      lis.forEach((li, i) => {
        const d = Math.abs(li.offsetLeft + li.offsetWidth / 2 - centre);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      return best;
    },
    [],
  );

  useMotionValueEvent(x, "change", (v) => {
    const i = centreIndex(v);
    setActive((prev) => (prev === i ? prev : i));
  });

  const goTo = (index: number) => {
    const tr = track.current;
    const vp = viewport.current;
    if (!tr || !vp) return;
    const li = tr.children[Math.max(0, Math.min(items.length - 1, index))] as HTMLElement | undefined;
    if (!li) return;
    const target = Math.max(min, Math.min(0, -(li.offsetLeft + li.offsetWidth / 2 - vp.clientWidth / 2)));
    animate(x, target, reduce ? { duration: 0 } : { type: "spring", stiffness: 60, damping: 18, mass: 1 });
  };

  const ensureVisible = (li: HTMLElement) => {
    const vp = viewport.current;
    if (!vp) return;
    const left = li.offsetLeft + x.get();
    const right = left + li.offsetWidth;
    if (left < 0 || right > vp.clientWidth) {
      const target = Math.max(min, Math.min(0, -(li.offsetLeft - vp.clientWidth * 0.1)));
      animate(x, target, { type: "spring", stiffness: 80, damping: 20 });
    }
  };

  const muted = tone === "dark" ? "text-ink/45" : "text-ivory/45";

  return (
    <div className={cn("relative", className)}>
      <div
        ref={viewport}
        className="relative overflow-hidden"
        style={{ "--rack-h": height.base, "--rack-h-md": height.md } as React.CSSProperties}
      >
        {/* The house name, set enormous behind the rail. */}
        <motion.p
          aria-hidden
          style={{ x: wordX }}
          initial={{ opacity: 0 }}
          animate={play ? { opacity: 1 } : undefined}
          transition={{ duration: 2.4, ease: EASE_LUXE }}
          className={cn(
            "pointer-events-none absolute top-[54%] left-0 -translate-y-1/2 font-serif text-[clamp(9rem,34vw,34rem)] leading-none font-light whitespace-nowrap select-none",
            tone === "dark" ? "text-ink/[0.055]" : "text-ivory/[0.06]",
          )}
        >
          {word}
        </motion.p>

        {/* The rail */}
        <motion.span
          aria-hidden
          className={cn("absolute inset-x-0 top-[calc(var(--rack-h)*0.016)] h-px origin-left md:top-[calc(var(--rack-h-md)*0.016)]", tone === "dark" ? "bg-ink/25" : "bg-ivory/25")}
          initial={{ scaleX: 0 }}
          animate={play ? { scaleX: 1 } : undefined}
          transition={{ duration: 1.8, ease: EASE_LUXE }}
        />

        <motion.ul
          ref={track}
          drag="x"
          dragConstraints={{ left: min, right: 0 }}
          dragElastic={0.06}
          dragTransition={{ power: 0.28, timeConstant: 480, bounceStiffness: 180, bounceDamping: 28 }}
          onPointerDown={() => (moved.current = 0)}
          onDrag={(_, info) => (moved.current = Math.max(moved.current, Math.abs(info.offset.x)))}
          onClickCapture={(e) => {
            if (moved.current > 6) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
          style={{ x }}
          className="gutter relative flex w-max cursor-grab items-start gap-[clamp(1.25rem,3.2vw,3.5rem)] pb-4 active:cursor-grabbing [--h:var(--rack-h)] md:[--h:var(--rack-h-md)]"
          aria-label="The rack"
        >
          {items.map((item, i) => {
            const cutout = cutoutFor(item.product, item.colour);
            const label = `${item.product.name} in ${colours[item.colour].name}`;
            return (
              <li key={item.key} className="group/garment relative">
                <TLink
                  href={productHref(item.product, item.colour)}
                  draggable={false}
                  aria-label={label}
                  onFocus={(e) => ensureVisible(e.currentTarget.parentElement as HTMLElement)}
                  className="block focus-visible:outline-offset-8"
                >
                  <HangingGarment
                    cutout={cutout}
                    velocity={velocity}
                    seed={i + 1}
                    drop={play}
                    delay={0.25 + i * 0.07}
                    preload={i < preloadFirst}
                    sizes="(min-width: 768px) 34vw, 70vw"
                  />
                  <span
                    className={cn(
                      "mt-3 flex items-baseline justify-between gap-4 px-[8%] transition-opacity duration-700 ease-luxe",
                      "opacity-60 group-hover/garment:opacity-100",
                    )}
                  >
                    <span className="font-serif text-lg leading-tight md:text-xl">{item.product.name}</span>
                    <Price eur={item.product.priceEUR} className="shrink-0 text-[0.75rem] tracking-wide" />
                  </span>
                  <span className={cn("label-sm mt-1 block px-[8%]", muted)}>{colours[item.colour].name}</span>
                </TLink>
              </li>
            );
          })}
        </motion.ul>
      </div>

      {controls && (
        <div className={cn("gutter mt-6 flex items-center gap-6 md:mt-8", tone === "dark" ? "text-ink" : "text-ivory")}>
          <p className={cn("label-sm hidden md:block", muted)}>
            {touch ? "Swipe to explore — Tap to discover" : "Drag to explore — Hover to turn — Click to discover"}
          </p>
          <p className={cn("label-sm md:hidden", muted)}>Swipe to explore</p>
          <span className={cn("relative h-px flex-1", tone === "dark" ? "bg-ink/10" : "bg-ivory/15")}>
            <motion.span
              className={cn("absolute inset-y-0 left-0 w-full origin-left", tone === "dark" ? "bg-ink/50" : "bg-ivory/60")}
              style={{ scaleX: progress }}
            />
          </span>
          <p className="label-sm tabular-nums" aria-live="polite">
            {pad(active + 1)} / {pad(items.length)}
          </p>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              disabled={active === 0}
              className="grid size-9 place-items-center transition-opacity hover:opacity-60 disabled:opacity-25"
              aria-label="Previous garment"
            >
              <ArrowLeft className="size-4" strokeWidth={1} />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              disabled={active === items.length - 1}
              className="grid size-9 place-items-center transition-opacity hover:opacity-60 disabled:opacity-25"
              aria-label="Next garment"
            >
              <ArrowRight className="size-4" strokeWidth={1} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

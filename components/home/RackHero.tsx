"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { introDelay } from "@/components/layout/IntroLoader";
import { Rack } from "@/components/rack/Rack";
import { TextLink } from "@/components/ui/Button";
import { colourList, inWords, rackItems } from "@/lib/catalog";
import { site } from "@/lib/site";
import { useRegisterHeaderTone } from "@/lib/store/headerTone";
import { EASE_LUXE } from "@/lib/utils";

const items = rackItems();
const GARMENTS = inWords(items.length).replace(/^./, (c) => c.toUpperCase());

/** The homepage opens on the rack itself: the whole collection, hung in a row. */
export function RackHero() {
  const [play, setPlay] = useState(false);
  useRegisterHeaderTone("dark");

  useEffect(() => {
    const t = window.setTimeout(() => setPlay(true), Math.max(0, introDelay() - 0.6) * 1000);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ivory text-ink"
      aria-labelledby="rack-title"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 80% 70% at 50% 55%, rgba(255,255,255,0.85), transparent 70%), linear-gradient(180deg, #f4f0e8 0%, #ece6da 100%)",
      }}
    >
      {/* Architectural frame lines */}
      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-[clamp(1.25rem,3.5vw,3.5rem)] w-px bg-ink/[0.07]" />
      <span aria-hidden className="pointer-events-none absolute inset-y-0 right-[clamp(1.25rem,3.5vw,3.5rem)] w-px bg-ink/[0.07]" />

      <motion.div
        className="gutter flex items-end justify-between gap-6 pt-24 md:pt-28"
        initial={{ opacity: 0, y: 10 }}
        animate={play ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 1.4, delay: 0.4, ease: EASE_LUXE }}
      >
        <div>
          <p className="eyebrow text-gold">Collection 001 — {site.season}</p>
          <h1 id="rack-title" className="display mt-3 text-[clamp(2rem,3.6vw,3.25rem)]">
            The Rack
          </h1>
        </div>
        <p className="hidden max-w-xs text-right text-[0.8125rem] leading-relaxed text-graphite md:block">
          {GARMENTS} garments in {colourList()}, hung in a single row. Take your time.
        </p>
      </motion.div>

      <div className="flex flex-1 flex-col justify-center pt-8 pb-8 md:pt-6 md:pb-10">
        <Rack items={items} play={play} preloadFirst={4} />
      </div>

      <motion.div
        className="gutter flex items-center justify-between gap-6 pb-8"
        initial={{ opacity: 0 }}
        animate={play ? { opacity: 1 } : undefined}
        transition={{ duration: 1.2, delay: 1.2 }}
      >
        <TextLink href="/collections/ready-to-wear">View every piece</TextLink>
        <TextLink href="/house" className="hidden sm:inline-flex">
          The House
        </TextLink>
      </motion.div>
    </section>
  );
}

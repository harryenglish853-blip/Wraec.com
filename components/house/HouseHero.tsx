"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { introDelay } from "@/components/layout/IntroLoader";
import { RevealText } from "@/components/motion/Reveal";
import { useRegisterHeaderTone } from "@/lib/store/headerTone";
import { EASE_LUXE } from "@/lib/utils";

/** A typographic hero: the monogram itself, drawn at architectural scale. */
export function HouseHero() {
  const [ready, setReady] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useRegisterHeaderTone("light");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const glyphY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const glyphScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), introDelay() * 1000);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-ivory">
      <motion.span
        aria-hidden
        style={{ y: glyphY, scale: glyphScale }}
        initial={{ opacity: 0, filter: "blur(18px)" }}
        animate={ready ? { opacity: 1, filter: "blur(0px)" } : undefined}
        transition={{ duration: 3, ease: EASE_LUXE }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[58%] font-serif text-[78vw] leading-none font-light text-transparent select-none md:text-[48vw]"
      >
        <span className="bg-gradient-to-b from-champagne/25 via-ivory/[0.07] to-transparent bg-clip-text">Æ</span>
      </motion.span>
      <motion.span
        aria-hidden
        className="absolute top-0 left-1/2 h-[38vh] w-px origin-top bg-gradient-to-b from-transparent via-gold/60 to-transparent"
        initial={{ scaleY: 0 }}
        animate={ready ? { scaleY: 1 } : undefined}
        transition={{ duration: 2.2, delay: 0.6, ease: EASE_LUXE }}
      />
      <div className="gutter relative grid w-full gap-8 pb-14 md:grid-cols-12 md:pb-20">
        <div className="md:col-span-7">
          <motion.p
            className="eyebrow text-champagne"
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1.2, delay: 0.7, ease: EASE_LUXE }}
          >
            About the House
          </motion.p>
          <RevealText as="h1" text="The House of Wræc" play={ready} delay={0.5} stagger={0.1} className="display mt-6 text-[clamp(3.75rem,9vw,9rem)]" />
        </div>
        <motion.p
          className="max-w-sm text-[0.9375rem] leading-relaxed text-ivory/65 md:col-span-4 md:col-start-9 md:self-end"
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.3, delay: 1.1, ease: EASE_LUXE }}
        >
          A house devoted to restraint: garments that speak in relief rather than volume, marked by a single, ancient
          letter.
        </motion.p>
      </div>
    </section>
  );
}

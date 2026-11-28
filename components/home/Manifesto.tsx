"use client";

import { motion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";

const TEXT =
  "In Old English, wræc meant exile — the condition of standing apart. We make few things, slowly, and we make them to last: garments that speak in relief rather than volume.";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <span className="relative inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}

/** A statement whose words illuminate one by one as the reader scrolls. */
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = TEXT.split(" ");

  return (
    <section className="gutter bg-ivory py-28 text-ink md:py-44">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex items-center gap-5">
          <span className="font-serif text-3xl font-light text-gold">Æ</span>
          <span className="h-px w-16 bg-gold/60" />
          <span className="eyebrow text-stone">The House of Wræc</span>
        </Reveal>
        <p ref={ref} className="display mt-12 text-[clamp(2rem,4.6vw,4.5rem)] leading-[1.08] tracking-[-0.005em]" aria-label={TEXT}>
          {words.map((w, i) => (
            <span key={i} aria-hidden>
              <Word progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                {w}
              </Word>{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

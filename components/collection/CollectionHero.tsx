"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { introDelay } from "@/components/layout/IntroLoader";
import { RevealText } from "@/components/motion/Reveal";
import { useRegisterHeaderTone } from "@/lib/store/headerTone";
import type { CollectionTone, Media } from "@/lib/catalog";
import { cn, EASE_CURTAIN, EASE_LUXE } from "@/lib/utils";

export const toneBg: Record<CollectionTone, string> = {
  noir: "bg-ink",
  loden: "bg-loden-deep",
  stone: "bg-charcoal",
  gold: "bg-noir",
  leather: "bg-ink",
};

const toneAccent: Record<CollectionTone, string> = {
  noir: "text-champagne",
  loden: "text-champagne",
  stone: "text-champagne",
  gold: "text-gold",
  leather: "text-champagne",
};

function useEntrance() {
  const [state, setState] = useState({ ready: false, delay: 0.1 });
  useEffect(() => {
    const t = window.setTimeout(() => setState({ ready: true, delay: 0 }), introDelay() * 1000);
    return () => window.clearTimeout(t);
  }, []);
  return state;
}

/** Split hero for live collections: a story on one side, the image on the other. */
export function CollectionHero({
  title,
  kicker,
  headline,
  description,
  hero,
  tone,
  meta,
}: {
  title: string;
  kicker: string;
  headline: string;
  description: string;
  hero: Media;
  tone: CollectionTone;
  meta: string;
}) {
  const { ready, delay } = useEntrance();
  useRegisterHeaderTone("light");
  return (
    <section className={cn("relative grid text-ivory md:min-h-[100svh] md:grid-cols-2", toneBg[tone])}>
      <div className="relative h-[68svh] overflow-hidden md:order-2 md:h-auto">
        <motion.div
          className="absolute inset-0"
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={ready ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
          transition={{ duration: 1.5, delay, ease: EASE_CURTAIN }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.2 }}
            animate={ready ? { scale: 1 } : undefined}
            transition={{ duration: 2.8, delay, ease: EASE_LUXE }}
          >
            <Image
              src={hero.src}
              alt={hero.alt}
              fill
              preload
              sizes="(min-width: 768px) 50vw, 100vw"
              quality={90}
              className="object-cover"
              style={{ objectPosition: hero.focus }}
            />
          </motion.div>
        </motion.div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/55 to-transparent" />
      </div>

      <div className="gutter relative flex flex-col justify-end pt-12 pb-14 md:order-1 md:pt-36 md:pb-16">
        <motion.p
          className={cn("eyebrow", toneAccent[tone])}
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.2, delay: delay + 0.5, ease: EASE_LUXE }}
        >
          {kicker}
        </motion.p>
        <RevealText
          as="h1"
          text={title}
          play={ready}
          delay={delay + 0.4}
          stagger={0.1}
          duration={1.5}
          className="display mt-6 text-[clamp(3.75rem,9vw,9rem)]"
        />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.3, delay: delay + 0.9, ease: EASE_LUXE }}
        >
          <p className="mt-8 font-serif text-2xl leading-snug font-light italic text-ivory/90 md:text-3xl">{headline}</p>
          <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-ivory/65">{description}</p>
          <div className="mt-12 flex items-center gap-6 border-t border-ivory/15 pt-6">
            <span className="label-sm text-ivory/55">{meta}</span>
            <a href="#pieces" className="label-sm link-draw ml-auto text-ivory/80">
              View the pieces
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/** Full-bleed hero for forthcoming divisions. */
export function ForthcomingHero({
  title,
  kicker,
  headline,
  hero,
  season,
}: {
  title: string;
  kicker: string;
  headline: string;
  hero: Media;
  season: string;
}) {
  const { ready, delay } = useEntrance();
  useRegisterHeaderTone("light");
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-ivory">
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 1.15 }}
        animate={ready ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 3, delay, ease: EASE_LUXE }}
      >
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          preload
          sizes="100vw"
          quality={90}
          className="object-cover"
          style={{ objectPosition: hero.focus }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/50" />
      <div className="gutter relative grid w-full gap-8 pb-14 md:grid-cols-12 md:pb-20">
        <div className="md:col-span-8">
          <motion.p
            className="eyebrow text-champagne"
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1.2, delay: delay + 0.6, ease: EASE_LUXE }}
          >
            {kicker} — {season}
          </motion.p>
          <RevealText
            as="h1"
            text={title}
            play={ready}
            delay={delay + 0.5}
            stagger={0.1}
            duration={1.5}
            className="display mt-6 text-[clamp(3.75rem,10vw,10rem)]"
          />
        </div>
        <motion.p
          className="font-serif text-2xl leading-snug font-light italic text-ivory/85 md:col-span-4 md:self-end md:text-3xl"
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.3, delay: delay + 1, ease: EASE_LUXE }}
        >
          {headline}
        </motion.p>
      </div>
    </section>
  );
}

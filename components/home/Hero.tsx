"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { introDelay } from "@/components/layout/IntroLoader";
import { RevealText } from "@/components/motion/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { TLink } from "@/components/ui/TLink";
import { site } from "@/lib/site";
import { cn, EASE_LUXE, pad } from "@/lib/utils";

const slides = [
  {
    src: "/media/products/aesc-dos-tee-black-back.jpg",
    alt: "The grand Æ monogram raised across the back of the Æ Dos Tee in Noir",
    focus: "56% 24%",
    chapter: "Noir",
    piece: "Æ Dos Tee",
    href: "/products/aesc-dos-tee",
  },
  {
    src: "/media/products/grand-aesc-tee-olive-front.jpg",
    alt: "The Grand Æ Tee in Loden, its monogram sculpted across the chest",
    focus: "50% 36%",
    chapter: "Loden",
    piece: "Grand Æ Tee",
    href: "/products/grand-aesc-tee",
  },
  {
    src: "/media/products/contour-wordmark-tee-black-front.jpg",
    alt: "The Contour Wordmark Tee in Noir with curved, double-stitched side panels",
    focus: "50% 12%",
    chapter: "Atelier",
    piece: "Contour Wordmark Tee",
    href: "/products/contour-wordmark-tee",
  },
];

const SLIDE_MS = 7000;

export function Hero() {
  const [ready, setReady] = useState(false);
  const [delay, setDelay] = useState(0.25);
  const [index, setIndex] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  useEffect(() => {
    const d = introDelay();
    // Start once the intro curtain has lifted (or immediately on repeat visits).
    const t = window.setTimeout(() => {
      setDelay(0);
      setReady(true);
    }, d * 1000);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!ready || site.campaign.heroVideo) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => window.clearInterval(t);
  }, [ready]);

  const slide = slides[index];

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink text-ivory" aria-label="Collection 001 campaign">
      <motion.div className="absolute inset-0" style={{ y: mediaY }}>
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.12 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.12 }}
          transition={{ duration: 2.6, delay, ease: EASE_LUXE }}
        >
          {site.campaign.heroVideo ? (
            <video
              className="absolute inset-0 size-full object-cover"
              src={site.campaign.heroVideo}
              poster={site.campaign.heroVideoPoster ?? undefined}
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            slides.map((s, i) => (
              <div
                key={s.src}
                className={cn(
                  "absolute inset-0 transition-opacity duration-[1800ms] ease-luxe",
                  i === index ? "opacity-100" : "opacity-0",
                )}
                aria-hidden={i !== index}
              >
                <div
                  className="kenburns absolute inset-0 animate-[kenburns_16s_ease-in-out_infinite_alternate]"
                  style={{ animationDelay: `${-i * 5}s` }}
                >
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    sizes="100vw"
                    quality={90}
                    preload={i === 0}
                    fetchPriority={i === 0 ? "high" : "low"}
                    className="object-cover brightness-[0.62]"
                    style={{ objectPosition: s.focus }}
                  />
                </div>
              </div>
            ))
          )}
        </motion.div>
      </motion.div>

      {/* Vignette & legibility gradients */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(13,12,11,0.65)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/60 to-transparent" />

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="gutter relative flex h-full flex-col justify-end pb-10 md:pb-14">
        <motion.p
          className="eyebrow text-champagne"
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, delay: delay + 0.5, ease: EASE_LUXE }}
        >
          Collection 001 — {site.season}
        </motion.p>

        <RevealText
          as="h1"
          text="Set Apart."
          play={ready}
          delay={delay + 0.35}
          stagger={0.12}
          duration={1.6}
          className="display mt-5 text-[clamp(4.25rem,15vw,14.5rem)] leading-[0.86] tracking-[-0.02em]"
        />

        <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end">
          <motion.div
            className="md:col-span-5"
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.4, delay: delay + 1, ease: EASE_LUXE }}
          >
            <p className="max-w-md text-[0.9375rem] leading-relaxed text-ivory/75">
              Heavyweight cotton, sculpted in tonal relief and marked with the Æ. The inaugural collection of the House of
              Wræc.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <LinkButton href="/collections/ready-to-wear" variant="light">
                Shop the Collection
              </LinkButton>
              <span className="hidden sm:inline-flex">
                <LinkButton href="/house" variant="outline-light">
                  The House
                </LinkButton>
              </span>
            </div>
          </motion.div>

          {!site.campaign.heroVideo && (
            <motion.div
              className="md:col-span-4 md:col-start-9"
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : {}}
              transition={{ duration: 1.4, delay: delay + 1.3 }}
            >
              <div className="hidden items-end justify-between gap-6 md:flex">
                <div className="min-w-0">
                  <p className="label-sm text-ivory/50">Now showing</p>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={slide.piece}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.7, ease: EASE_LUXE }}
                    >
                      <TLink href={slide.href} className="mt-2 inline-block font-serif text-xl link-draw md:text-2xl">
                        {slide.piece}
                      </TLink>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <p className="eyebrow shrink-0 text-ivory/60 tabular-nums">
                  {pad(index + 1)} / {pad(slides.length)}
                </p>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {slides.map((s, i) => (
                  <button
                    key={s.src}
                    type="button"
                    onClick={() => setIndex(i)}
                    className="group py-2 text-left"
                    aria-label={`Show ${s.chapter}: ${s.piece}`}
                    aria-current={i === index}
                  >
                    <span className="relative block h-px overflow-hidden bg-ivory/20">
                      <span
                        key={i === index ? `p-${index}` : `idle-${i}`}
                        className={cn("absolute inset-y-0 left-0 bg-ivory", i < index || (i === index && ready) ? "w-full" : "w-0")}
                        style={i === index && ready ? { animation: `grow ${SLIDE_MS}ms linear both` } : undefined}
                      />
                    </span>
                    <span className="label-sm mt-2.5 block text-ivory/45 transition-colors group-hover:text-ivory group-aria-[current=true]:text-ivory">
                      {s.chapter}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      <motion.div
        aria-hidden
        className="absolute bottom-0 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 pb-6 md:flex"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1.2, delay: delay + 1.8 }}
      >
        <span className="label-sm text-ivory/50">Scroll</span>
        <span className="block h-10 w-px animate-[scroll-cue_2.4s_var(--ease-luxe)_infinite] bg-ivory/60" />
      </motion.div>
    </section>
  );
}

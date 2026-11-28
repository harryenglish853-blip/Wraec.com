"use client";

import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import type { Media } from "@/lib/catalog";
import { cn, EASE_LUXE } from "@/lib/utils";

type Props = {
  image: Pick<Media, "src" | "alt" | "focus">;
  sizes: string;
  className?: string;
  /** Percentage the image travels in each direction while scrolling past. */
  intensity?: number;
  /** Reveal the frame with a clip-path wipe as it enters the viewport. */
  reveal?: boolean;
  preload?: boolean;
  imageClassName?: string;
  quality?: number;
  children?: React.ReactNode;
};

/**
 * An image that drifts slower than the page (parallax) and optionally
 * reveals itself with a curtain wipe and a slow settle in scale.
 */
export function ParallaxImage({
  image,
  sizes,
  className,
  intensity = 7,
  reveal = true,
  preload,
  imageClassName,
  quality,
  children,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.12 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${intensity}%`, `${intensity}%`]);
  const scale = 1 + (intensity * 2.2) / 100;
  const shown = !reveal || inView;

  const media = (
    <motion.div className="absolute inset-0" style={reduce ? undefined : { y, scale }}>
      <motion.div
        className="absolute inset-0"
        initial={reveal ? { scale: 1.18 } : false}
        animate={shown ? { scale: 1 } : undefined}
        transition={{ duration: 2.4, ease: EASE_LUXE }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          preload={preload}
          quality={quality}
          className={cn("object-cover", imageClassName)}
          style={image.focus ? { objectPosition: image.focus } : undefined}
        />
      </motion.div>
    </motion.div>
  );

  if (!reveal) {
    return (
      <div ref={ref} className={cn("relative overflow-hidden bg-studio", className)}>
        {media}
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div
        className="absolute inset-0 overflow-hidden bg-studio"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={shown ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
        transition={{ duration: 1.6, ease: EASE_LUXE }}
      >
        {media}
        {children}
      </motion.div>
    </div>
  );
}

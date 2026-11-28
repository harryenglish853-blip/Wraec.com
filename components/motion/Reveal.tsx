"use client";

import { motion } from "motion/react";
import { Fragment } from "react";
import type { ReactNode } from "react";
import { EASE_LUXE } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  amount?: number;
};

/** Fades and lifts content as it enters the viewport. */
export function Reveal({ children, className, delay = 0, y = 28, duration = 1.3, amount = 0.25 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE_LUXE }}
    >
      {children}
    </motion.div>
  );
}

type TextTag = "h1" | "h2" | "h3" | "p" | "span" | "div";

type RevealTextProps = {
  text: string;
  as?: TextTag;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  /** When provided, animates on this flag instead of on scroll into view. */
  play?: boolean;
  id?: string;
};

/** Words rise from beneath a mask, one after another. */
export function RevealText({ text, as = "h2", className, delay = 0, stagger = 0.07, duration = 1.25, play, id }: RevealTextProps) {
  const Tag = motion[as];
  const words = text.split(" ");
  const controlled = play !== undefined;
  return (
    <Tag
      id={id}
      className={className}
      aria-label={text}
      initial="hidden"
      {...(controlled
        ? { animate: play ? "shown" : "hidden" }
        : { whileInView: "shown", viewport: { once: true, amount: 0.3 } })}
    >
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span aria-hidden className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className="inline-block will-change-transform"
              variants={{
                hidden: { y: "112%" },
                shown: { y: "0%", transition: { duration, delay: delay + i * stagger, ease: EASE_LUXE } },
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}

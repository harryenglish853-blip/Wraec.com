"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import type { Cutout } from "@/lib/catalog";
import { cn } from "@/lib/utils";

/** Hook length above the collar, as a fraction of the garment height. */
export const HOOK = 0.14;

type Props = {
  cutout: Cutout;
  /** CSS length for the garment height, e.g. "min(52svh, 560px)". Exposed as --h; when omitted, --h is inherited. */
  height?: string;
  /** Velocity (px/s) of the rail the garment hangs from — drives the swing. */
  velocity?: MotionValue<number>;
  /** Hover to turn the garment on its hanger. */
  turn?: boolean;
  /** Hang the garment on entrance (drop in, then settle). */
  drop?: boolean;
  delay?: number;
  sizes: string;
  preload?: boolean;
  /** Varies the pendulum so neighbours never swing in unison. */
  seed?: number;
  className?: string;
  /** Larger extra swing when the garment first appears (e.g. arriving along the rail). */
  arrival?: number;
};

function Hook({ gradientId }: { gradientId: string }) {
  return (
    <svg viewBox="0 0 30 100" preserveAspectRatio="xMidYMin meet" className="h-full w-full overflow-visible" aria-hidden>
      <defs>
        <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#e6cf98" />
          <stop offset="55%" stopColor="#a88b57" />
          <stop offset="100%" stopColor="#6e5630" />
        </linearGradient>
      </defs>
      <path
        d="M15 100 L15 46 C15 36 25 32 25 20 C25 10 19 4 13 4 C7 4 3.5 8.5 3.5 14"
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * A garment hanging from a brass hook. It swings like a pendulum when the
 * rail it hangs from moves, breathes almost imperceptibly at rest, and turns
 * on its hanger to follow the cursor.
 */
export function HangingGarment({
  cutout,
  height,
  velocity,
  turn = true,
  drop,
  delay = 0,
  sizes,
  preload,
  seed = 0,
  className,
  arrival = 0,
}: Props) {
  const reduce = useReducedMotion();
  const gid = useId().replace(/:/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const zero = useMotionValue(0);
  const v = velocity ?? zero;

  const variance = ((seed * 9301 + 49297) % 233280) / 233280; // deterministic 0–1
  const swingTarget = useTransform(v, (vel) => Math.max(-13, Math.min(13, vel / 110)));
  const swing = useSpring(swingTarget, { stiffness: 34 + variance * 22, damping: 3.2 + variance * 1.6, mass: 1.1 });
  const nudge = useSpring(0, { stiffness: 55 + variance * 20, damping: 3.5 });
  const rotate = useTransform<number, number>([swing, nudge], ([a, b]) => (reduce ? 0 : a + b));
  const tilt = useMotionValue(0);
  const rotateY = useSpring(tilt, { stiffness: 70, damping: 14 });

  useEffect(() => {
    if (reduce) return;
    const kick = arrival || (drop ? (variance > 0.5 ? 5 : -5) : 0);
    if (!kick) return;
    const t1 = window.setTimeout(() => nudge.set(kick), (delay + (drop ? 0.55 : 0.05)) * 1000);
    const t2 = window.setTimeout(() => nudge.set(0), (delay + (drop ? 0.7 : 0.2)) * 1000);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [arrival, drop, delay, nudge, reduce, variance]);

  const aspect = cutout.width / cutout.height;
  const neckFromTop = HOOK + cutout.neckY; // in units of --h

  return (
    <motion.div
      ref={ref}
      className={cn("relative shrink-0 [perspective:1400px]", className)}
      style={
        {
          ...(height ? { "--h": height } : {}),
          width: `calc(var(--h) * ${aspect.toFixed(4)})`,
          height: `calc(var(--h) * ${(1 + HOOK).toFixed(3)})`,
        } as React.CSSProperties
      }
      initial={drop && !reduce ? { y: "-18%", opacity: 0 } : false}
      animate={drop && !reduce ? { y: "0%", opacity: 1 } : undefined}
      transition={{ type: "spring", stiffness: 90, damping: 14, delay }}
      onPointerMove={(e) => {
        if (!turn || reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        tilt.set(((e.clientX - r.left) / r.width - 0.5) * 44);
      }}
      onPointerEnter={(e) => {
        if (!turn || reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        nudge.set(e.clientX < r.left + r.width / 2 ? 2.5 : -2.5);
        window.setTimeout(() => nudge.set(0), 140);
      }}
      onPointerLeave={() => tilt.set(0)}
    >
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ rotate, rotateY, originX: cutout.neckX, originY: 0, transformStyle: "preserve-3d" }}
      >
        <div
          className={cn("absolute inset-0", !reduce && "animate-[breathe_7s_ease-in-out_infinite]")}
          style={{ transformOrigin: `${cutout.neckX * 100}% 0%`, animationDelay: `${-variance * 7}s` }}
        >
          {/* The hook rises from inside the collar to the rail. */}
          <div
            className="absolute top-0"
            style={{
              left: `calc(${cutout.neckX * 100}% - var(--h) * 0.03)`,
              width: "calc(var(--h) * 0.06)",
              height: `calc(var(--h) * ${(neckFromTop + 0.04).toFixed(3)})`,
            }}
          >
            <Hook gradientId={`hook-${gid}`} />
          </div>
          <div className="absolute inset-x-0 bottom-0" style={{ height: "var(--h)" }}>
            <Image
              src={cutout.src}
              alt={cutout.alt}
              fill
              sizes={sizes}
              preload={preload}
              draggable={false}
              className="pointer-events-none object-contain select-none"
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

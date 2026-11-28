"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { useOverlay } from "@/lib/store/shop";

let instance: Lenis | null = null;

export const getLenis = () => instance;

export function scrollToTop(immediate = true) {
  if (instance) instance.scrollTo(0, { immediate, force: true });
  else window.scrollTo({ top: 0, behavior: immediate ? "instant" : "smooth" });
}

/**
 * Inertial smooth scrolling (Lenis). Disabled for visitors who prefer
 * reduced motion and on coarse pointers, where native momentum is better.
 */
export function SmoothScroll() {
  const { overlay } = useOverlay();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      autoRaf: true,
    });
    instance = lenis;
    return () => {
      lenis.destroy();
      instance = null;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (overlay) {
      instance?.stop();
      root.style.overflow = "hidden";
    } else {
      instance?.start();
      root.style.overflow = "";
    }
  }, [overlay]);

  return null;
}

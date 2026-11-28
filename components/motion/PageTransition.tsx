"use client";

import { motion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { createStore, useStore } from "@/lib/store/persistent";
import { closeOverlays } from "@/lib/store/shop";
import { EASE_CURTAIN } from "@/lib/utils";
import { scrollToTop } from "./SmoothScroll";

type Phase = "idle" | "cover" | "hold" | "reveal";
const store = createStore<{ phase: Phase; href: string | null }>({ phase: "idle", href: null });

function samePath(href: string) {
  try {
    const url = new URL(href, window.location.href);
    return url.origin === window.location.origin && url.pathname === window.location.pathname;
  } catch {
    return false;
  }
}

/**
 * Called by <TLink> during client-side navigation. Returns true when the
 * curtain transition takes over the navigation (the caller should then
 * prevent the default navigation).
 */
export function beginPageTransition(href: string): boolean {
  if (typeof window === "undefined") return false;
  closeOverlays();
  if (samePath(href)) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const current = store.get();
  if (current.phase !== "idle") return true; // ignore repeated clicks mid-transition
  store.set({ phase: "cover", href });
  return true;
}

export function PageCurtain() {
  const { phase, href } = useStore(store);
  const router = useRouter();
  const pathname = usePathname();
  const lastPath = useRef(pathname);
  const fallback = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Reveal once the destination route has rendered.
  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    if (store.get().phase === "hold") {
      if (fallback.current) clearTimeout(fallback.current);
      scrollToTop();
      requestAnimationFrame(() => store.set({ phase: "reveal", href: null }));
    } else {
      closeOverlays();
    }
  }, [pathname]);

  useEffect(() => () => {
    if (fallback.current) clearTimeout(fallback.current);
  }, []);

  const onCovered = () => {
    if (store.get().phase !== "cover" || !href) return;
    store.set({ phase: "hold", href });
    router.push(href, { scroll: false });
    fallback.current = setTimeout(() => {
      if (store.get().phase === "hold") {
        scrollToTop();
        store.set({ phase: "reveal", href: null });
      }
    }, 2600);
  };

  const target =
    phase === "idle" ? { y: "100%" } : phase === "reveal" ? { y: "-100%" } : { y: "0%" };

  return (
    <motion.div
      aria-hidden
      initial={false}
      animate={target}
      transition={
        phase === "idle"
          ? { duration: 0 }
          : { duration: phase === "reveal" ? 0.95 : 0.75, ease: EASE_CURTAIN }
      }
      onAnimationComplete={() => {
        if (phase === "cover") onCovered();
        else if (phase === "reveal") store.set({ phase: "idle", href: null });
      }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink text-ivory"
      style={{ visibility: phase === "idle" ? "hidden" : "visible", pointerEvents: phase === "idle" ? "none" : "auto" }}
    >
      <motion.div
        initial={false}
        animate={phase === "cover" || phase === "hold" ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.6, ease: EASE_CURTAIN, delay: phase === "cover" ? 0.25 : 0 }}
        className="flex flex-col items-center gap-5"
      >
        <span className="font-serif text-5xl font-light">Æ</span>
        <span className="h-px w-16 bg-gold/70" />
      </motion.div>
    </motion.div>
  );
}

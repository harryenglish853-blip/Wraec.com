"use client";

import { useEffect, useId } from "react";
import { createStore, useStore } from "./persistent";

/**
 * Pages that open on a full-bleed stage tell the header which text colour to
 * use while it floats transparently over them ("light" text on dark stages,
 * "dark" text on light ones). The most recently registered page wins, which
 * keeps this correct while Next.js keeps previous routes mounted but hidden.
 */
type Tone = "light" | "dark";
const store = createStore<{ id: string; tone: Tone }[]>([]);

export function useHeaderTone(): Tone | null {
  const entries = useStore(store);
  return entries.length ? entries[entries.length - 1].tone : null;
}

export function useRegisterHeaderTone(tone: Tone) {
  const id = useId();
  useEffect(() => {
    store.set((prev) => [...prev.filter((e) => e.id !== id), { id, tone }]);
    return () => store.set((prev) => prev.filter((e) => e.id !== id));
  }, [id, tone]);
}

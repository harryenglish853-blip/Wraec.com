"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import type { ReactNode } from "react";
import { EASE_LUXE } from "@/lib/utils";

export function Accordion({ items, defaultOpen }: { items: { title: string; content: ReactNode }[]; defaultOpen?: number }) {
  const [open, setOpen] = useState<number | null>(defaultOpen ?? null);
  const base = useId();
  return (
    <div className="border-t border-current/15">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${base}-panel-${i}`;
        const buttonId = `${base}-button-${i}`;
        return (
          <div key={item.title} className="border-b border-current/15">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between py-5 text-left"
              >
                <span className="eyebrow">{item.title}</span>
                <span aria-hidden className="relative block size-3">
                  <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current" />
                  <motion.span
                    className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current"
                    animate={{ rotate: isOpen ? 0 : 90 }}
                    transition={{ duration: 0.5, ease: EASE_LUXE }}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE_LUXE }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 text-[0.9375rem] leading-relaxed text-current/80">{item.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

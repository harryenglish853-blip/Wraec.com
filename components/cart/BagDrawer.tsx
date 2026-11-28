"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { LinkButton } from "@/components/ui/Button";
import { Price } from "@/components/ui/Price";
import { DeliveryNote } from "@/components/ui/DeliveryNote";
import { TLink } from "@/components/ui/TLink";
import { colourList, inWords, products } from "@/lib/catalog";
import { useHydrated } from "@/lib/store/persistent";
import { clearAdded, useCart, useLastAdded, useOverlay } from "@/lib/store/shop";
import { useDialog } from "@/lib/useDialog";
import { EASE_CURTAIN, EASE_LUXE } from "@/lib/utils";
import { BagLine } from "./BagLine";
import { CheckoutButton } from "./CheckoutButton";

export function BagDrawer() {
  const { overlay, close } = useOverlay();
  const open = overlay === "bag";
  const ref = useRef<HTMLElement>(null);
  const cart = useCart();
  const hydrated = useHydrated();
  const lastAdded = useLastAdded();
  useDialog(open, close, ref);

  useEffect(() => {
    if (!open) clearAdded();
  }, [open]);

  const recentlyAdded = lastAdded?.id ?? null;
  const lines = hydrated ? cart.lines : [];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="bag-backdrop"
            className="fixed inset-0 z-[69] bg-ink/50 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            onClick={close}
            aria-hidden
          />
          <motion.aside
            key="bag-panel"
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="bag-title"
            className="fixed inset-y-0 right-0 z-[70] flex w-full flex-col bg-ivory text-ink sm:w-[460px]"
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.9, ease: EASE_CURTAIN }}
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-6 md:px-8">
              <h2 id="bag-title" className="eyebrow">
                Your Bag <span className="text-stone">({hydrated ? cart.count : 0})</span>
              </h2>
              <button type="button" onClick={close} className="-mr-2 p-2" aria-label="Close bag">
                <X className="size-5" strokeWidth={1} />
              </button>
            </div>

            {recentlyAdded && (
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: EASE_LUXE }}
                className="label-sm bg-ink px-6 py-3 text-champagne md:px-8"
                role="status"
              >
                Added to your bag
              </motion.p>
            )}

            <div className="flex-1 overflow-y-auto px-6 md:px-8" data-lenis-prevent>
              {lines.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.35, ease: EASE_LUXE }}
                  className="flex h-full flex-col items-center justify-center py-16 text-center"
                >
                  <span className="font-serif text-6xl font-light text-ink/20">Æ</span>
                  <p className="mt-6 font-serif text-2xl">Your bag is empty.</p>
                  <p className="mt-3 max-w-xs text-[0.875rem] text-graphite">
                    Begin with Collection 001 — {inWords(products.length)} pieces in {colourList()}.
                  </p>
                  <LinkButton href="/collections/ready-to-wear" className="mt-8">
                    Discover the Collection
                  </LinkButton>
                </motion.div>
              ) : (
                <ul className="divide-y divide-ink/10">
                  {lines.map((line, i) => (
                    <motion.li
                      key={line.id}
                      layout
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: 0.25 + i * 0.06, ease: EASE_LUXE }}
                      className={recentlyAdded === line.id ? "relative" : undefined}
                    >
                      <BagLine line={line} />
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-ink/10 px-6 pt-6 pb-8 md:px-8">
                {cart.subtotal != null && (
                  <div className="flex items-baseline justify-between">
                    <span className="eyebrow">Subtotal</span>
                    <Price usd={cart.subtotal} code className="font-serif text-2xl" />
                  </div>
                )}
                <DeliveryNote className="mt-2 text-[0.8125rem] text-graphite" />
                <CheckoutButton className="mt-6" />
                <TLink href="/bag" className="eyebrow link-static mx-auto mt-5 block w-fit">
                  View Bag
                </TLink>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

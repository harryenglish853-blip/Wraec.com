"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Media } from "@/lib/catalog";
import { useDialog } from "@/lib/useDialog";
import { EASE_LUXE, pad } from "@/lib/utils";

export function Lightbox({
  images,
  index,
  onClose,
  onIndex,
}: {
  images: Media[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const open = index !== null;
  useDialog(open, onClose, ref);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onIndex(((index ?? 0) + 1) % images.length);
      if (e.key === "ArrowLeft") onIndex(((index ?? 0) - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = "";
    };
  }, [open, index, images.length, onIndex]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[75] bg-ink text-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE_LUXE }}
          data-lenis-prevent
        >
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={index}
              className="absolute inset-0 md:inset-10"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: EASE_LUXE }}
            >
              <Image src={images[index].src} alt={images[index].alt} fill sizes="100vw" quality={90} className="object-contain" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 md:p-8">
            <span className="label-sm text-ivory/60 tabular-nums">
              {pad(index + 1)} / {pad(images.length)}
            </span>
            <button type="button" onClick={onClose} className="p-2" aria-label="Close image viewer">
              <X className="size-6" strokeWidth={1} />
            </button>
          </div>
          {images.length > 1 && (
            <>
              <button
                type="button"
                className="absolute top-1/2 left-3 -translate-y-1/2 p-3 md:left-8"
                onClick={() => onIndex((index - 1 + images.length) % images.length)}
                aria-label="Previous image"
              >
                <ChevronLeft className="size-7" strokeWidth={0.75} />
              </button>
              <button
                type="button"
                className="absolute top-1/2 right-3 -translate-y-1/2 p-3 md:right-8"
                onClick={() => onIndex((index + 1) % images.length)}
                aria-label="Next image"
              >
                <ChevronRight className="size-7" strokeWidth={0.75} />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

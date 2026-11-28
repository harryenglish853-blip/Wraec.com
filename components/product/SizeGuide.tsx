"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { sizeChart } from "@/lib/catalog";
import { useDialog } from "@/lib/useDialog";
import { cn, EASE_CURTAIN } from "@/lib/utils";

export function SizeGuide({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [unit, setUnit] = useState<"cm" | "in">("cm");
  useDialog(open, onClose, ref);
  const fmt = (cm: number) => (unit === "cm" ? cm : Math.round((cm / 2.54) * 10) / 10);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[69] bg-ink/50 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="size-guide-title"
            className="fixed inset-y-0 right-0 z-[70] flex w-full flex-col overflow-y-auto bg-ivory text-ink sm:w-[520px]"
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.85, ease: EASE_CURTAIN }}
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-6 md:px-10">
              <h2 id="size-guide-title" className="eyebrow">
                Size Guide
              </h2>
              <button type="button" onClick={onClose} className="-mr-2 p-2" aria-label="Close size guide">
                <X className="size-5" strokeWidth={1} />
              </button>
            </div>
            <div className="px-6 py-10 md:px-10">
              <p className="font-serif text-3xl leading-snug">An oversized, boxy silhouette.</p>
              <p className="mt-4 text-[0.875rem] leading-relaxed text-graphite">
                Measurements are of the garment, taken flat. For the intended drape, choose your usual size; for a closer
                line, take one size down.
              </p>
              <div className="mt-8 flex gap-2" role="group" aria-label="Units">
                {(["cm", "in"] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    aria-pressed={unit === u}
                    onClick={() => setUnit(u)}
                    className={cn("label-sm border px-4 py-2", unit === u ? "border-ink bg-ink text-ivory" : "border-ink/20")}
                  >
                    {u === "cm" ? "Centimetres" : "Inches"}
                  </button>
                ))}
              </div>
              <table className="mt-8 w-full text-left text-[0.875rem]">
                <caption className="sr-only">Garment measurements in {unit === "cm" ? "centimetres" : "inches"}</caption>
                <thead>
                  <tr className="border-b border-ink/20">
                    {["Size", "Half chest", "Length", "Shoulder", "Sleeve"].map((h) => (
                      <th key={h} scope="col" className="label-sm py-3 font-normal text-stone">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sizeChart.map((r) => (
                    <tr key={r.size} className="border-b border-ink/10">
                      <th scope="row" className="py-3.5 font-normal">
                        {r.size}
                      </th>
                      <td className="tabular-nums">{fmt(r.chest)}</td>
                      <td className="tabular-nums">{fmt(r.length)}</td>
                      <td className="tabular-nums">{fmt(r.shoulder)}</td>
                      <td className="tabular-nums">{fmt(r.sleeve)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-8 text-[0.8125rem] leading-relaxed text-graphite">
                Unsure of your size? Our client advisors will gladly help — <a href="/contact" className="underline underline-offset-2">contact us</a>.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

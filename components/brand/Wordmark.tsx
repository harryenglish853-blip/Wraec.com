import { cn } from "@/lib/utils";

/** The house wordmark: W R Æ C, set in widely tracked capitals. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn("font-serif leading-none font-normal tracking-[0.42em] [margin-right:-0.42em]", className)}
      aria-label="Wræc"
    >
      <span aria-hidden>WRÆC</span>
    </span>
  );
}

export function Monogram({ className }: { className?: string }) {
  return (
    <span className={cn("font-serif leading-none font-light", className)} aria-hidden>
      Æ
    </span>
  );
}

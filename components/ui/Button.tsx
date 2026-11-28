import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TLink } from "./TLink";

type Variant = "dark" | "light" | "outline-light" | "outline-dark" | "gold";

const styles: Record<Variant, { base: string; sweep: string; hoverText: string }> = {
  dark: { base: "bg-ink text-ivory", sweep: "bg-gold-deep", hoverText: "group-hover/btn:text-ivory" },
  light: { base: "bg-ivory text-ink", sweep: "bg-champagne", hoverText: "group-hover/btn:text-ink" },
  "outline-light": {
    base: "border border-ivory/45 text-ivory",
    sweep: "bg-ivory",
    hoverText: "group-hover/btn:text-ink",
  },
  "outline-dark": { base: "border border-ink/35 text-ink", sweep: "bg-ink", hoverText: "group-hover/btn:text-ivory" },
  gold: { base: "bg-gold text-ink", sweep: "bg-champagne", hoverText: "group-hover/btn:text-ink" },
};

function Inner({ variant, children }: { variant: Variant; children: ReactNode }) {
  const s = styles[variant];
  return (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 translate-y-[101%] transition-transform duration-700 ease-luxe group-hover/btn:translate-y-0 group-focus-visible/btn:translate-y-0",
          s.sweep,
        )}
      />
      <span className={cn("relative z-10 inline-flex items-center gap-3 transition-colors duration-700 ease-luxe", s.hoverText)}>
        {children}
      </span>
    </>
  );
}

const shared =
  "group/btn relative inline-flex min-h-13 items-center justify-center overflow-hidden px-9 text-[0.6875rem] font-normal uppercase tracking-[0.28em] transition-opacity disabled:opacity-40";

type LinkButtonProps = Omit<ComponentProps<typeof TLink>, "className"> & { variant?: Variant; className?: string };

export function LinkButton({ variant = "dark", className, children, ...rest }: LinkButtonProps) {
  return (
    <TLink className={cn(shared, styles[variant].base, className)} {...rest}>
      <Inner variant={variant}>{children}</Inner>
    </TLink>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant };

export function Button({ variant = "dark", className, children, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={cn(shared, styles[variant].base, className)} {...rest}>
      <Inner variant={variant}>{children}</Inner>
    </button>
  );
}

/** A quiet text link with an underline that draws away on hover. */
export function TextLink({
  className,
  children,
  ...rest
}: Omit<ComponentProps<typeof TLink>, "className"> & { className?: string }) {
  return (
    <TLink className={cn("eyebrow link-static inline-flex items-center gap-2", className)} {...rest}>
      {children}
    </TLink>
  );
}

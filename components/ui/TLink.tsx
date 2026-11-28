"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { beginPageTransition } from "@/components/motion/PageTransition";

type Props = ComponentProps<typeof Link>;

/** next/link with the house curtain transition. */
export function TLink({ onNavigate, href, ...rest }: Props) {
  return (
    <Link
      href={href}
      {...rest}
      onNavigate={(e) => {
        onNavigate?.(e);
        const target = typeof href === "string" ? href : `${href.pathname ?? ""}${href.search ?? ""}`;
        if (beginPageTransition(target)) e.preventDefault();
      }}
    />
  );
}

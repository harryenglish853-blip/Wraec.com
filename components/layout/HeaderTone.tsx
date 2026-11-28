"use client";

import { useRegisterHeaderTone } from "@/lib/store/headerTone";

/** Drop into a server component to declare the header tone for that page. */
export function HeaderTone({ tone }: { tone: "light" | "dark" }) {
  useRegisterHeaderTone(tone);
  return null;
}

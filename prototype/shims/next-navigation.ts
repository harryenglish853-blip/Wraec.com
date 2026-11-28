/** Prototype stand-in for `next/navigation`, backed by the in-page router. */
import { useMemo } from "react";
import { navigate, useLocation } from "../router";

export function useRouter() {
  return useMemo(
    () => ({
      push: (href: string, opts?: { scroll?: boolean }) => navigate(href, { scroll: opts?.scroll }),
      replace: (href: string, opts?: { scroll?: boolean }) => navigate(href, { replace: true, scroll: opts?.scroll }),
      back: () => window.history.back(),
      forward: () => window.history.forward(),
      refresh: () => {},
      prefetch: () => {},
    }),
    [],
  );
}

export function usePathname() {
  return useLocation().pathname;
}

export function useSearchParams() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

export function notFound(): never {
  throw new Error("notFound() is not available in the prototype");
}

export function redirect(href: string): never {
  navigate(href);
  throw new Error("redirect");
}

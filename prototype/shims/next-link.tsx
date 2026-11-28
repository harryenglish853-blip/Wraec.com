/** Prototype stand-in for `next/link`: renders a real <a> and routes in-page. */
/* eslint-disable @typescript-eslint/no-unused-vars -- Next-only props are accepted and dropped. */
import type { AnchorHTMLAttributes, MouseEvent, Ref } from "react";
import { navigate, toHash } from "../router";

type Href = string | { pathname?: string | null; search?: string | null };
type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: Href;
  scroll?: boolean;
  prefetch?: boolean | null;
  replace?: boolean;
  onNavigate?: (e: { preventDefault: () => void }) => void;
  ref?: Ref<HTMLAnchorElement>;
};

export default function Link({ href, scroll, prefetch: _prefetch, replace, onNavigate, onClick, ...rest }: Props) {
  const target = typeof href === "string" ? href : `${href.pathname ?? ""}${href.search ?? ""}`;
  return (
    <a
      {...rest}
      href={toHash(target)}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        let prevented = false;
        onNavigate?.({ preventDefault: () => (prevented = true) });
        if (!prevented) navigate(target, { replace, scroll });
      }}
    />
  );
}

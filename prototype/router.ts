/**
 * In-page router for the hosted prototype. The real site uses Next.js
 * routing; the prototype keeps a "virtual URL" in memory and mirrors it to a
 * plain #hash so views can be bookmarked and the back button works.
 */
import { useSyncExternalStore } from "react";

type Loc = { pathname: string; search: string };

const KNOWN: Record<string, string> = {
  "/": "home",
  "/collections": "collections",
  "/house": "house",
  "/contact": "contact",
  "/client-services/shipping-returns": "shipping-returns",
  "/legal/privacy": "privacy",
  "/legal/terms": "terms",
  "/search": "search",
  "/wishlist": "wishlist",
  "/bag": "bag",
  "/account": "account",
  "/checkout/success": "thank-you",
};
const BY_HASH = Object.fromEntries(Object.entries(KNOWN).map(([k, v]) => [v, k]));

export function toHash(href: string): string {
  const u = new URL(href, "https://wraec.local");
  const colour = u.searchParams.get("colour");
  const m = u.pathname.match(/^\/(products|collections)\/([a-z0-9-]+)$/);
  if (m) return `#${m[1] === "products" ? "p" : "c"}-${m[2]}${colour ? `--${colour}` : ""}`;
  return `#${KNOWN[u.pathname] ?? "not-found"}`;
}

export function fromHash(hash: string): Loc {
  const h = hash.replace(/^#/, "");
  if (!h) return { pathname: "/", search: "" };
  const m = h.match(/^(p|c)-([a-z0-9-]+?)(?:--([a-z]+))?$/);
  if (m) return { pathname: `/${m[1] === "p" ? "products" : "collections"}/${m[2]}`, search: m[3] ? `?colour=${m[3]}` : "" };
  return { pathname: BY_HASH[h] ?? "/__missing", search: "" };
}

let loc: Loc = typeof window === "undefined" ? { pathname: "/", search: "" } : fromHash(window.location.hash);
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

let expected = "";

function setHash(hash: string, replace: boolean) {
  try {
    if (replace) window.history.replaceState(window.history.state, "", hash);
    else if (window.location.hash !== hash) {
      expected = hash; // our own change — the hashchange it fires is ignored once
      window.location.hash = hash;
    }
  } catch {
    /* the host frame may refuse; the in-memory route still works */
  }
}

export function navigate(href: string, opts: { replace?: boolean; scroll?: boolean } = {}) {
  const u = new URL(href, "https://wraec.local" + loc.pathname);
  loc = { pathname: u.pathname, search: u.search };
  setHash(toHash(u.pathname + u.search), Boolean(opts.replace));
  emit();
  if (opts.scroll !== false) window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
}

/** Update only the query (used by filters / colour pickers) without a new history entry. */
export function replaceQuery(params: URLSearchParams) {
  const next = new URLSearchParams();
  for (const k of ["colour", "q"]) {
    const v = params.get(k);
    if (v) next.set(k, v);
  }
  const search = next.toString() ? `?${next}` : "";
  if (search === loc.search) return;
  loc = { ...loc, search };
  setHash(toHash(loc.pathname + loc.search), true);
  emit();
}

if (typeof window !== "undefined") {
  window.addEventListener("hashchange", () => {
    if (expected && window.location.hash === expected) {
      expected = "";
      return;
    }
    loc = fromHash(window.location.hash);
    emit();
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  });
}

export function useLocation(): Loc {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => loc,
    () => loc,
  );
}

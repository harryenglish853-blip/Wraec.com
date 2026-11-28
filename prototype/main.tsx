/**
 * Hosted prototype of the Wræc site: the real components, rendered
 * client-side with an in-page router (see prototype/README.md).
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import AccountPage from "@/app/account/page";
import BagPage from "@/app/bag/page";
import CheckoutSuccessPage from "@/app/checkout/success/page";
import ShippingReturnsPage from "@/app/client-services/shipping-returns/page";
import CollectionsIndex from "@/app/collections/page";
import ContactPage from "@/app/contact/page";
import HousePage from "@/app/house/page";
import PrivacyPage from "@/app/legal/privacy/page";
import TermsPage from "@/app/legal/terms/page";
import NotFound from "@/app/not-found";
import Home from "@/app/page";
import SearchPage from "@/app/search/page";
import WishlistPage from "@/app/wishlist/page";
import { BagDrawer } from "@/components/cart/BagDrawer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { IntroLoader } from "@/components/layout/IntroLoader";
import { MenuOverlay } from "@/components/layout/MenuOverlay";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { ShipToBoot } from "@/components/layout/ShipToBoot";
import { PageCurtain } from "@/components/motion/PageTransition";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { CollectionPage } from "@/components/pages/CollectionPage";
import { ProductPage } from "@/components/pages/ProductPage";
import { Providers } from "@/components/Providers";
import { getCollection, getProduct } from "@/lib/catalog";
import { navigate, replaceQuery, useLocation } from "./router";

/* --- Integration stand-ins: the prototype has no server ------------------ */
const realFetch = window.fetch.bind(window);
window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  const path = url.replace(/^https?:\/\/[^/]+/, "");
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
  await new Promise((r) => setTimeout(r, 450));
  if (path.startsWith("/api/checkout"))
    return json(
      {
        error: "price_not_set",
        message: "Pricing for Collection 001 is being finalised, and this prototype does not take payment. A client advisor can reserve these pieces for you.",
      },
      409,
    );
  if (path.startsWith("/api/newsletter") || path.startsWith("/api/contact")) return json({ ok: true, delivered: false });
  return realFetch(input, init);
};

/* Components update ?colour= / ?q= through history.replaceState — route that in-page. */
const realReplace = window.history.replaceState.bind(window.history);
window.history.replaceState = (state: unknown, unused: string, url?: string | URL | null) => {
  if (url && !(typeof url === "string" && url.startsWith("#"))) {
    replaceQuery(new URL(url, window.location.href).searchParams);
    return;
  }
  realReplace(state, unused, url);
};

/* Plain <a href="/…"> links inside copy route in-page too. */
document.addEventListener("click", (e) => {
  const a = (e.target as HTMLElement).closest?.("a[href^='/']") as HTMLAnchorElement | null;
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  navigate(a.getAttribute("href")!);
});

// Same intro behaviour as the site: the opening curtain plays once per session.
try {
  const d = document.documentElement;
  if (sessionStorage.getItem("wraec.intro")) d.dataset.intro = "seen";
  else {
    sessionStorage.setItem("wraec.intro", "1");
    d.dataset.intro = "play";
  }
} catch {
  document.documentElement.dataset.intro = "play";
}

function Route() {
  const { pathname } = useLocation();
  const product = pathname.match(/^\/products\/([a-z0-9-]+)$/);
  if (product) {
    const p = getProduct(product[1]);
    return p ? <ProductPage key={p.slug} product={p} /> : <NotFound />;
  }
  const collection = pathname.match(/^\/collections\/([a-z0-9-]+)$/);
  if (collection) {
    const c = getCollection(collection[1]);
    return c ? <CollectionPage key={c.slug} collection={c} /> : <NotFound />;
  }
  switch (pathname) {
    case "/":
      return <Home />;
    case "/collections":
      return <CollectionsIndex />;
    case "/house":
      return <HousePage />;
    case "/contact":
      return <ContactPage />;
    case "/client-services/shipping-returns":
      return <ShippingReturnsPage />;
    case "/legal/privacy":
      return <PrivacyPage />;
    case "/legal/terms":
      return <TermsPage />;
    case "/search":
      return <SearchPage />;
    case "/wishlist":
      return <WishlistPage />;
    case "/bag":
      return <BagPage />;
    case "/account":
      return <AccountPage />;
    case "/checkout/success":
      return <CheckoutSuccessPage />;
    default:
      return <NotFound />;
  }
}

function App() {
  return (
    <Providers>
      <IntroLoader />
      <SmoothScroll />
      <ShipToBoot />
      <Header />
      <MenuOverlay />
      <SearchOverlay />
      <BagDrawer />
      <main id="main" tabIndex={-1} className="outline-none">
        <Route />
      </main>
      <Footer />
      <PageCurtain />
      <div aria-hidden className="grain" />
    </Providers>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

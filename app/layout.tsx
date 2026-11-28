import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { BagDrawer } from "@/components/cart/BagDrawer";
import { Providers } from "@/components/Providers";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { IntroLoader, introScript } from "@/components/layout/IntroLoader";
import { MenuOverlay } from "@/components/layout/MenuOverlay";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { ShipToBoot } from "@/components/layout/ShipToBoot";
import { PageCurtain } from "@/components/motion/PageTransition";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { site } from "@/lib/site";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const text = Jost({
  variable: "--font-text",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Wræc — Maison · Collection 001",
    template: "%s — Wræc",
  },
  description: site.description,
  applicationName: "Wræc",
  keywords: ["Wræc", "Wraec", "luxury", "fashion house", "Æ monogram", "ready-to-wear", "Collection 001"],
  openGraph: {
    type: "website",
    siteName: "Wræc",
    title: "Wræc — Maison · Collection 001",
    description: site.description,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0d0c0b",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-svh">
        <Providers>
          <IntroLoader />
          <SmoothScroll />
          <ShipToBoot />
          <Header />
          <MenuOverlay />
          <SearchOverlay />
          <BagDrawer />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <PageCurtain />
          <div aria-hidden className="grain" />
        </Providers>
      </body>
    </html>
  );
}

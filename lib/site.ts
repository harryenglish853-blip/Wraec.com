/**
 * House-wide configuration. Copy here is used across navigation, footer,
 * metadata and client services pages.
 */
export const site = {
  name: "Wræc",
  wordmark: "WRÆC",
  monogram: "Æ",
  legalName: "Wræc",
  tagline: "Maison · Collection 001",
  description:
    "Wræc is a house of quiet luxury. Collection 001: heavyweight cotton, sculpted in tonal relief and marked with the Æ monogram.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://wraec.co",
  season: "Autumn–Winter 2026",
  /** Client services inbox: shown on Contact, the footer, legal pages and order confirmations. */
  email: "noirechelon.tech@icloud.com",
  hours: "Monday to Saturday, 10:00 – 19:00 CET",
  shipping: {
    complimentaryOver: 0,
    returnDays: 30,
  },
  /**
   * Campaign media slots. When brand campaign photography or film is ready,
   * point these at the new files (in /public) — the layouts adapt.
   * `heroVideo` (e.g. "/media/campaign/hero.mp4") replaces the hero slideshow.
   */
  campaign: {
    heroVideo: null as string | null,
    heroVideoPoster: null as string | null,
  },
} as const;

export const primaryNav = [
  { label: "Women", href: "/collections/women" },
  { label: "Men", href: "/collections/men" },
  { label: "Signature Æ", href: "/collections/signature" },
] as const;

export const menuNav = [
  { label: "Women", href: "/collections/women", image: "/media/products/aesc-monogram-tee-olive-front.jpg" },
  { label: "Men", href: "/collections/men", image: "/media/products/contour-wordmark-tee-black-front.jpg" },
  { label: "Ready-to-Wear", href: "/collections/ready-to-wear", image: "/media/products/aesc-dos-tee-black-back.jpg" },
  { label: "Signature Æ", href: "/collections/signature", image: "/media/products/grand-aesc-tee-olive-front.jpg" },
  { label: "Leather Goods", href: "/collections/leather-goods", image: "/media/textures/leather-aesc.jpg" },
  { label: "Accessories", href: "/collections/accessories", image: "/media/textures/gold-aesc.jpg" },
  { label: "The House", href: "/house", image: "/media/products/grand-aesc-tee-olive-detail.jpg" },
] as const;

export const footerNav = [
  {
    title: "Client Services",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Shipping & Returns", href: "/client-services/shipping-returns" },
      { label: "Your Account", href: "/account" },
      { label: "Wishlist", href: "/wishlist" },
    ],
  },
  {
    title: "The House",
    links: [
      { label: "About the House", href: "/house" },
      { label: "All Collections", href: "/collections" },
      { label: "Signature Æ", href: "/collections/signature" },
      { label: "Search", href: "/search" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Terms & Conditions", href: "/legal/terms" },
    ],
  },
] as const;

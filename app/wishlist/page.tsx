import type { Metadata } from "next";
import { WishlistView } from "@/components/account/WishlistView";
import { Reveal, RevealText } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "The pieces you have saved at the House of Wræc.",
  robots: { index: false, follow: true },
};

export default function WishlistPage() {
  return (
    <div className="min-h-[80svh] bg-ivory pt-32 pb-28 text-ink md:pt-44 md:pb-40">
      <div className="gutter">
        <Reveal>
          <p className="eyebrow text-gold">Your selection</p>
        </Reveal>
        <RevealText as="h1" text="Wishlist" className="display mt-6 text-[clamp(3.5rem,8vw,8rem)]" />
        <div className="mt-16 md:mt-24">
          <WishlistView />
        </div>
      </div>
    </div>
  );
}

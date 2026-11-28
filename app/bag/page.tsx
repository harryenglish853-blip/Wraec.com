import type { Metadata } from "next";
import { BagView } from "@/components/cart/BagView";
import { Reveal, RevealText } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Your Bag",
  description: "Review the pieces in your bag before checkout.",
  robots: { index: false, follow: true },
};

export default function BagPage() {
  return (
    <div className="min-h-[80svh] bg-ivory pt-32 pb-28 text-ink md:pt-44 md:pb-40">
      <div className="gutter">
        <Reveal>
          <p className="eyebrow text-gold">Shopping bag</p>
        </Reveal>
        <RevealText as="h1" text="Your Bag" className="display mt-6 text-[clamp(3.5rem,8vw,8rem)]" />
        <div className="mt-16 md:mt-24">
          <BagView />
        </div>
      </div>
    </div>
  );
}

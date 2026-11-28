import type { Metadata } from "next";
import { AccountView } from "@/components/account/AccountView";
import { Reveal, RevealText } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Your Account",
  description: "Sign in or create your account with the House of Wræc.",
  robots: { index: false, follow: true },
};

export default function AccountPage() {
  return (
    <div className="min-h-[80svh] bg-ivory pt-32 pb-28 text-ink md:pt-44 md:pb-40">
      <div className="gutter">
        <Reveal>
          <p className="eyebrow text-gold">Client account</p>
        </Reveal>
        <RevealText as="h1" text="Your Account" className="display mt-6 text-[clamp(3.5rem,8vw,8rem)]" />
        <div className="mt-16 md:mt-24">
          <AccountView />
        </div>
      </div>
    </div>
  );
}

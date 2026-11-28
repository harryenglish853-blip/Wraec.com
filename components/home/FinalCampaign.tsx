import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { textures } from "@/lib/catalog";

export function FinalCampaign() {
  return (
    <section aria-labelledby="final-title" className="bg-ink text-ivory">
      <ParallaxImage
        image={textures.leatherMonogram}
        sizes="100vw"
        quality={90}
        className="min-h-[100svh] w-full"
        intensity={8}
        reveal={false}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-transparent to-ink" />
        <div className="gutter relative flex min-h-[100svh] flex-col justify-between py-24 md:py-28">
          <Reveal className="flex items-center justify-between">
            <p className="eyebrow text-champagne">Correspondence</p>
            <p className="eyebrow text-ivory/50">Maison Wræc</p>
          </Reveal>
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <RevealText id="final-title" text="Enter the house." className="display text-[clamp(3.5rem,8vw,8rem)]" />
              <Reveal delay={0.2}>
                <p className="mt-8 max-w-md text-[0.9375rem] leading-relaxed text-ivory/70">
                  Receive letters from the house — new collections before they are released, private appointments, and
                  the opening of the leather and accessories ateliers.
                </p>
              </Reveal>
            </div>
            <Reveal className="md:col-span-5 md:col-start-8" delay={0.3}>
              <NewsletterForm source="home-campaign" />
            </Reveal>
          </div>
        </div>
      </ParallaxImage>
    </section>
  );
}

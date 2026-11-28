import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/Button";

export function HouseStory() {
  return (
    <section className="relative overflow-hidden bg-ink py-28 text-ivory md:py-44" aria-labelledby="house-title">
      <span
        aria-hidden
        className="pointer-events-none absolute -top-[12vw] -right-[6vw] font-serif text-[52vw] leading-none font-light text-ivory/[0.025] select-none"
      >
        Æ
      </span>
      <div className="gutter relative grid gap-16 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-5">
          <ParallaxImage
            image={{ src: "/media/products/grand-aesc-tee-olive-detail.jpg", alt: "The Æ monogram raised in tonal embroidery, seen up close" }}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="aspect-[4/5]"
          />
          <p className="label-sm mt-4 text-ivory/40">The Æ — raised tonal embroidery</p>
        </div>
        <div className="flex flex-col justify-center md:col-span-6 md:col-start-7">
          <Reveal>
            <p className="eyebrow text-champagne">The House</p>
          </Reveal>
          <RevealText id="house-title" text="Two letters, bound as one." className="display mt-6 text-[clamp(3rem,6.4vw,6rem)]" />
          <Reveal delay={0.15}>
            <div className="mt-10 grid gap-6 text-[0.9375rem] leading-relaxed text-ivory/70 lg:grid-cols-2 lg:gap-10">
              <p>
                At the heart of the house name sits the Æ — the æsc, an Old English letter named for the ash tree. Two
                forms joined so closely that neither can be read without the other.
              </p>
              <p>
                It is the idea the house is built on: restraint and strength, held together. A mark pressed into cloth
                rather than printed upon it, meant to be discovered rather than announced.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.3} className="mt-12 flex items-center gap-8">
            <TextLink href="/house" className="text-ivory">
              Discover the House
            </TextLink>
            <span className="h-px flex-1 bg-ivory/15" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

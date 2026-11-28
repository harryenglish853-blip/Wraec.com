import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/Button";

function Caption({ children }: { children: React.ReactNode }) {
  return <p className="label-sm mt-4 text-stone">{children}</p>;
}

/** Chapter I — Noir: an asymmetric editorial spread on ivory. */
export function ChapterNoir() {
  return (
    <section className="gutter bg-ivory pb-28 text-ink md:pb-44" aria-labelledby="chapter-noir">
      <div className="grid gap-y-16 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-7">
          <ParallaxImage
            image={{ src: "/media/products/aesc-arc-tee-black-front.jpg", alt: "The Æ Arc Tee in Noir — a curved seam resolving into a raised monogram", focus: "58% 52%" }}
            sizes="(min-width: 768px) 58vw, 100vw"
            className="aspect-[4/5]"
          />
          <Caption>Æ Arc Tee — Noir</Caption>
        </div>
        <div className="flex flex-col justify-between md:col-span-4 md:col-start-9">
          <div className="md:pt-24">
            <Reveal>
              <p className="eyebrow text-gold">Chapter I</p>
            </Reveal>
            <RevealText id="chapter-noir" text="Noir" className="display mt-6 text-[clamp(4.5rem,11vw,10rem)]" />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-sm text-[0.9375rem] leading-relaxed text-graphite">
                Black, as the house sees it, is not an absence but a surface for light. Raised monograms and corded
                seams are cut tone-on-tone so that each piece is read in shadow — a silhouette first, a detail second.
              </p>
              <TextLink href="/collections/ready-to-wear?colour=black" className="mt-10">
                Explore Noir
              </TextLink>
            </Reveal>
          </div>
          <div className="mt-16 md:mt-24 md:w-[86%] md:self-end">
            <ParallaxImage
              image={{ src: "/media/products/meridian-tee-black-detail.jpg", alt: "Detail of the Meridian Tee's raised ribs beside the wordmark in metallic thread" }}
              sizes="(min-width: 768px) 28vw, 100vw"
              className="aspect-square"
              intensity={5}
            />
            <Caption>Meridian Tee — detail</Caption>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Chapter II — Loden: a full-bleed band followed by an offset pair. */
export function ChapterLoden() {
  return (
    <section className="bg-parchment pb-28 text-ink md:pb-44" aria-labelledby="chapter-loden">
      <ParallaxImage
        image={{ src: "/media/products/yoke-wordmark-tee-olive-front.jpg", alt: "The Yoke Wordmark Tee in Loden, its wordmark crowned by a curved yoke seam", focus: "50% 14%" }}
        sizes="100vw"
        className="aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-[21/9]"
        intensity={9}
        quality={90}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-loden-deep/85 via-loden-deep/10 to-transparent" />
        <div className="gutter absolute inset-x-0 bottom-0 grid pb-10 text-ivory md:grid-cols-12 md:pb-16">
          <div className="md:col-span-6">
            <Reveal>
              <p className="eyebrow text-champagne">Chapter II</p>
            </Reveal>
            <RevealText id="chapter-loden" text="Loden" className="display mt-5 text-[clamp(4.5rem,11vw,10rem)]" />
          </div>
          <Reveal className="mt-6 md:col-span-4 md:col-start-9 md:mt-0 md:self-end" delay={0.25}>
            <p className="max-w-sm text-[0.9375rem] leading-relaxed text-ivory/80">
              A deep, mineral green taken from the woollen cloth of alpine winters — the house&apos;s second colour,
              chosen because it recedes.
            </p>
            <TextLink href="/collections/ready-to-wear?colour=olive" className="mt-8 text-ivory">
              Explore Loden
            </TextLink>
          </Reveal>
        </div>
      </ParallaxImage>

      <div className="gutter mt-20 grid gap-y-14 md:mt-32 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-5 md:col-start-2">
          <ParallaxImage
            image={{ src: "/media/products/plaque-tee-olive-front.jpg", alt: "The Wræc Plaque Tee in Loden", focus: "50% 32%" }}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="aspect-[4/5]"
          />
          <Caption>Wræc Plaque Tee — Loden</Caption>
        </div>
        <div className="md:col-span-4 md:col-start-8 md:mt-56">
          <ParallaxImage
            image={{ src: "/media/products/aesc-contour-tee-olive-front.jpg", alt: "The Æ Contour Tee in Loden with curved panel seams", focus: "56% 34%" }}
            sizes="(min-width: 768px) 32vw, 100vw"
            className="aspect-[3/4]"
            intensity={5}
          />
          <Caption>Æ Contour Tee — Loden</Caption>
          <Reveal delay={0.1}>
            <p className="mt-10 font-serif text-2xl leading-snug text-ink/80 md:text-[1.75rem]">
              “Every seam is a line drawn with purpose — never decoration, always architecture.”
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Chapter III — Ecru: undyed cloth on a deep, warm ground. */
export function ChapterEcru() {
  return (
    <section className="bg-[#241c16] py-28 text-ivory md:py-44" aria-labelledby="chapter-ecru">
      <div className="gutter grid gap-y-16 md:grid-cols-12 md:gap-x-8">
        <div className="flex flex-col justify-end md:col-span-4 md:pb-24">
          <Reveal>
            <p className="eyebrow text-champagne">Chapter III</p>
          </Reveal>
          <RevealText id="chapter-ecru" text="Ecru" className="display mt-6 text-[clamp(4.5rem,11vw,10rem)]" />
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-sm text-[0.9375rem] leading-relaxed text-ivory/70">
              The colour of cloth left undyed — warm, quiet and close to the skin. Here the relief is read in soft light: a
              monogram drawn as a single line, a colonnade of raised seams, the house name at full scale.
            </p>
            <TextLink href="/collections/ready-to-wear?colour=ecru" className="mt-10 text-ivory">
              Explore Ecru
            </TextLink>
          </Reveal>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <ParallaxImage
            image={{ src: "/media/products/aesc-outline-tee-ecru-front.jpg", alt: "The Æ Outline Tee in Ecru — a monumental Æ traced in raised relief", focus: "60% 50%" }}
            sizes="(min-width: 768px) 58vw, 100vw"
            className="aspect-[4/5] md:aspect-[5/6]"
          />
          <Caption>Æ Outline Tee — Ecru</Caption>
        </div>
      </div>
      <div className="gutter mt-16 grid grid-cols-2 gap-x-3 gap-y-12 md:mt-28 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-4">
          <ParallaxImage
            image={{ src: "/media/products/colonnade-tee-ecru-detail.jpg", alt: "Colonnade Tee in Ecru — raised columns beneath the wordmark" }}
            sizes="(min-width: 768px) 31vw, 50vw"
            className="aspect-square"
            intensity={5}
          />
          <Caption>Colonnade Tee — detail</Caption>
        </div>
        <div className="md:col-span-4 md:mt-24">
          <ParallaxImage
            image={{ src: "/media/products/aesc-contour-tee-ecru-macro.jpg", alt: "Æ Contour Tee in Ecru — the raised Æ beside a curved seam" }}
            sizes="(min-width: 768px) 31vw, 50vw"
            className="aspect-square"
            intensity={5}
          />
          <Caption>Æ Contour Tee — detail</Caption>
        </div>
        <div className="col-span-2 md:col-span-4 md:mt-48">
          <ParallaxImage
            image={{ src: "/media/products/grand-wordmark-tee-ecru-detail.jpg", alt: "Grand Wordmark Tee in Ecru — the house name in deep relief" }}
            sizes="(min-width: 768px) 31vw, 100vw"
            className="aspect-[4/3] md:aspect-square"
            intensity={5}
          />
          <Caption>Grand Wordmark Tee — detail</Caption>
        </div>
      </div>
    </section>
  );
}

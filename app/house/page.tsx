import type { Metadata } from "next";
import { HouseHero } from "@/components/house/HouseHero";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { divisions, textures } from "@/lib/catalog";
import { pad } from "@/lib/utils";

export const metadata: Metadata = {
  title: "The House",
  description:
    "The philosophy of Wræc — a house named for an Old English word for exile, marked by the Æ, and devoted to garments that speak in relief rather than volume.",
  alternates: { canonical: "/house" },
};

const principles = [
  { title: "Restraint", text: "Nothing is added that does not need to be there. Colour, logo and ornament are held back until they become quiet." },
  { title: "Relief", text: "The house marks its pieces in raised thread rather than print — a mark discovered by light, not announced by colour." },
  { title: "Permanence", text: "Heavyweight cloth, dense collars and reinforced seams. Pieces are made to be kept, then kept again." },
  { title: "Discretion", text: "Few pieces, made in considered numbers. The house speaks to those who are already looking." },
];

export default function HousePage() {
  return (
    <>
      <HouseHero />

      <section className="gutter bg-ivory py-28 text-ink md:py-44" aria-labelledby="name-title">
        <div className="grid gap-16 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-5">
            <Reveal>
              <p className="eyebrow text-gold">I — The Name</p>
            </Reveal>
            <RevealText id="name-title" text="Wræc, n." className="display mt-6 text-[clamp(4rem,9vw,8.5rem)]" />
            <Reveal delay={0.1}>
              <p className="mt-4 font-serif text-xl italic text-stone">Old English · exile; the state of being set apart.</p>
            </Reveal>
          </div>
          <Reveal className="space-y-6 text-[1.0625rem] leading-[1.8] text-graphite md:col-span-6 md:col-start-7 md:pt-24" delay={0.2}>
            <p>
              In Old English, <em className="font-serif text-xl text-ink">wræc</em> described exile — the condition of
              one who stands apart from the crowd. The house took the word as a quiet declaration: it would not follow
              the season, raise its voice, or chase attention.
            </p>
            <p>
              What remains is a discipline. Few pieces, made in considered numbers. A palette reduced to what recedes. A
              mark pressed into cloth rather than printed upon it.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink text-ivory" aria-labelledby="letter-title">
        <div className="grid md:grid-cols-2">
          <ParallaxImage image={{ src: "/media/products/aesc-dos-tee-black-detail.jpg", alt: "The grand Æ monogram raised across the back of a Noir tee" }} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-square md:aspect-auto md:min-h-[100vh]" />
          <div className="gutter flex flex-col justify-center py-24 md:py-32 md:pl-16">
            <Reveal>
              <p className="eyebrow text-champagne">II — The Letter</p>
            </Reveal>
            <RevealText id="letter-title" text="Æ, called æsc." className="display mt-6 text-[clamp(3.5rem,7vw,7rem)]" />
            <Reveal delay={0.2}>
              <p className="mt-10 max-w-md text-[1.0625rem] leading-[1.8] text-ivory/70">
                At the heart of the name sits a ligature: A and E bound so closely that they share a single stroke. In the
                Old English alphabet it was called <em className="font-serif text-xl text-ivory">æsc</em> — the ash tree.
              </p>
              <p className="mt-6 max-w-md text-[1.0625rem] leading-[1.8] text-ivory/70">
                The house took it as its monogram: two forms that cannot be read apart — restraint and strength, held as
                one.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="gutter bg-ivory py-28 text-ink md:py-44" aria-labelledby="method-title">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <Reveal>
              <p className="eyebrow text-gold">III — The Method</p>
            </Reveal>
            <RevealText id="method-title" text="Four principles." className="display mt-6 text-[clamp(3.5rem,7vw,7rem)]" />
          </div>
        </div>
        <ol className="mt-16 grid gap-px bg-ink/10 md:mt-24 md:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <li key={p.title} className="bg-ivory">
              <Reveal delay={i * 0.08} className="flex h-full flex-col p-6 md:p-10">
                <span className="label-sm text-gold">{pad(i + 1)}</span>
                <h3 className="display mt-12 text-4xl md:mt-20 md:text-5xl">{p.title}</h3>
                <p className="mt-6 text-[0.9375rem] leading-relaxed text-graphite">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-noir text-ivory" aria-labelledby="future-title">
        <ParallaxImage image={textures.goldMonogram} sizes="100vw" className="aspect-[4/3] w-full md:aspect-[21/9]" intensity={8} quality={90}>
          <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/20 to-transparent" />
        </ParallaxImage>
        <div className="gutter grid gap-12 py-24 md:grid-cols-12 md:py-32">
          <div className="md:col-span-5">
            <Reveal>
              <p className="eyebrow text-champagne">IV — The Future</p>
            </Reveal>
            <RevealText id="future-title" text="Beyond the first collection." className="display mt-6 text-[clamp(3rem,5.4vw,5.5rem)]" />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-sm text-[0.9375rem] leading-relaxed text-ivory/60">
                Ready-to-wear is the first room of the house. Others are being prepared with the same patience.
              </p>
              <TextLink href="/collections" className="mt-10 text-ivory">
                All collections
              </TextLink>
            </Reveal>
          </div>
          <ul className="border-t border-ivory/15 md:col-span-6 md:col-start-7">
            {divisions.map((d, i) => (
              <li key={d.key}>
                <Reveal delay={i * 0.05} className="flex items-baseline justify-between gap-6 border-b border-ivory/15 py-5">
                  <span className="font-serif text-2xl md:text-3xl">{d.name}</span>
                  <span className={`label-sm ${d.status === "live" ? "text-champagne" : "text-ivory/40"}`}>
                    {d.status === "live" ? "Now open" : d.status === "forthcoming" ? "Forthcoming" : "In development"}
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="gutter bg-ivory py-28 text-center text-ink md:py-40">
        <Reveal>
          <span className="font-serif text-6xl font-light text-gold">Æ</span>
          <p className="display mx-auto mt-10 max-w-4xl text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[1.1]">
            “Made slowly, worn quietly, kept for a long time.”
          </p>
          <LinkButton href="/collections/ready-to-wear" className="mt-14">
            Discover Collection 001
          </LinkButton>
        </Reveal>
      </section>
    </>
  );
}

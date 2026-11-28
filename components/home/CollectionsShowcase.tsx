import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { TLink } from "@/components/ui/TLink";
import { getCollection } from "@/lib/catalog";
import { cn, pad } from "@/lib/utils";

const tiles = [
  { slug: "women", className: "md:col-span-7", aspect: "aspect-[4/5]" },
  { slug: "men", className: "md:col-span-5 md:mt-40", aspect: "aspect-[4/5]" },
  { slug: "signature", className: "md:col-span-5", aspect: "aspect-square" },
  { slug: "ready-to-wear", className: "md:col-span-7 md:mt-24", aspect: "aspect-[4/3]" },
  { slug: "leather-goods", className: "md:col-span-6", aspect: "aspect-[3/2]" },
  { slug: "accessories", className: "md:col-span-6 md:mt-16", aspect: "aspect-[3/2]" },
];

export function CollectionsShowcase() {
  return (
    <section className="gutter bg-ivory py-28 text-ink md:py-44" aria-labelledby="collections-title">
      <div className="mb-16 grid gap-8 md:mb-24 md:grid-cols-12">
        <div className="md:col-span-7">
          <Reveal>
            <p className="eyebrow text-gold">The Collections</p>
          </Reveal>
          <RevealText id="collections-title" text="Six doors into the house." className="display mt-6 text-[clamp(3rem,7vw,6.5rem)]" />
        </div>
        <Reveal className="md:col-span-4 md:col-start-9 md:self-end" delay={0.2}>
          <p className="text-[0.9375rem] leading-relaxed text-graphite">
            Ready-to-wear for women and men, the Signature Æ, and the first glimpses of the leather and accessories
            ateliers.
          </p>
        </Reveal>
      </div>

      <div className="grid gap-x-8 gap-y-16 md:grid-cols-12 md:gap-y-24">
        {tiles.map((tile, i) => {
          const c = getCollection(tile.slug);
          if (!c) return null;
          const forthcoming = c.status === "forthcoming";
          return (
            <div key={tile.slug} className={tile.className}>
              <TLink href={`/collections/${c.slug}`} className="group block" aria-label={`${c.title}${forthcoming ? " — forthcoming" : ""}`}>
                <ParallaxImage
                  image={c.hero}
                  sizes={tile.className.includes("col-span-7") ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 46vw, 100vw"}
                  className={tile.aspect}
                  imageClassName="transition-transform duration-[2000ms] ease-luxe group-hover:scale-[1.05]"
                  intensity={6}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-ivory md:p-8">
                    <div>
                      <p className="label-sm text-ivory/60">
                        {pad(i + 1)} — {forthcoming ? "Forthcoming" : c.kicker.split(" — ")[0]}
                      </p>
                      <h3 className="display mt-3 text-4xl md:text-6xl">{c.title}</h3>
                    </div>
                    <span className="eyebrow link-draw mb-1 hidden shrink-0 sm:inline">{forthcoming ? "Preview" : "Discover"}</span>
                  </div>
                </ParallaxImage>
              </TLink>
              <p className={cn("mt-4 max-w-md text-[0.8125rem] leading-relaxed text-graphite")}>{c.headline}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

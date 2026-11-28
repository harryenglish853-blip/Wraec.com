import type { Metadata } from "next";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { TLink } from "@/components/ui/TLink";
import { collections, divisions } from "@/lib/catalog";
import { pad } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Collections",
  description: "Every collection of the House of Wræc — ready-to-wear, Signature Æ, and the forthcoming leather and accessories ateliers.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsIndex() {
  const published = collections.filter((c) => c.published);
  return (
    <div className="bg-ivory pt-32 text-ink md:pt-44">
      <header className="gutter grid gap-8 pb-20 md:grid-cols-12 md:pb-28">
        <div className="md:col-span-8">
          <Reveal>
            <p className="eyebrow text-gold">The Collections</p>
          </Reveal>
          <RevealText as="h1" text="Every door of the house." className="display mt-6 text-[clamp(3.5rem,8vw,8rem)]" />
        </div>
        <Reveal className="md:col-span-4 md:self-end" delay={0.2}>
          <p className="text-[0.9375rem] leading-relaxed text-graphite">
            Collection 001 is the house&apos;s first chapter. The leather and accessories ateliers follow — with watches,
            jewellery, fragrance and home in development.
          </p>
        </Reveal>
      </header>

      <div className="gutter grid gap-x-8 gap-y-16 pb-28 sm:grid-cols-2 lg:grid-cols-3 md:pb-40">
        {published.map((c, i) => (
          <TLink key={c.slug} href={`/collections/${c.slug}`} className={`group block ${i % 3 === 1 ? "lg:mt-24" : ""}`}>
            <ParallaxImage
              image={c.hero}
              sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"
              className="aspect-[4/5]"
              intensity={5}
              imageClassName="transition-transform duration-[2000ms] ease-luxe group-hover:scale-[1.05]"
            />
            <div className="mt-5 flex items-baseline justify-between gap-4">
              <h2 className="display text-4xl md:text-5xl">
                <span className="link-draw">{c.title}</span>
              </h2>
              <span className="label-sm text-stone">{pad(i + 1)}</span>
            </div>
            <p className="mt-2 text-[0.8125rem] text-graphite">
              {c.status === "forthcoming" ? `Forthcoming — ${c.forthcoming?.season}` : c.headline}
            </p>
          </TLink>
        ))}
      </div>

      <section className="bg-ink py-24 text-ivory md:py-36" aria-labelledby="divisions-title">
        <div className="gutter grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow text-champagne">The Divisions</p>
            <h2 id="divisions-title" className="display mt-6 text-5xl md:text-6xl">
              A house, not a label.
            </h2>
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-ivory/60">
              Each division opens only when its first pieces meet the standard of the house.
            </p>
          </div>
          <ul className="border-t border-ivory/15 md:col-span-7 md:col-start-6">
            {divisions.map((d, i) => {
              const status = d.status === "live" ? "Available" : d.status === "forthcoming" ? "Forthcoming" : "In development";
              const inner = (
                <div className="flex items-baseline gap-6 border-b border-ivory/15 py-6">
                  <span className="label-sm w-8 text-gold">{pad(i + 1)}</span>
                  <div className="flex-1">
                    <p className="font-serif text-3xl">{d.name}</p>
                    <p className="mt-1.5 text-[0.8125rem] text-ivory/50">{d.description}</p>
                  </div>
                  <span className={`label-sm ${d.status === "live" ? "text-champagne" : "text-ivory/40"}`}>{status}</span>
                </div>
              );
              return (
                <li key={d.key}>
                  {d.collectionSlug ? (
                    <TLink href={`/collections/${d.collectionSlug}`} className="block transition-opacity hover:opacity-70">
                      {inner}
                    </TLink>
                  ) : (
                    inner
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}

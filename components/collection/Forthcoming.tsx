import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import type { Collection } from "@/lib/catalog";
import { pad } from "@/lib/utils";

/** The atelier preview for a division that has not launched yet. */
export function Forthcoming({ collection }: { collection: Collection }) {
  const f = collection.forthcoming;
  return (
    <section id="pieces" className="gutter bg-ivory py-24 text-ink md:py-40" aria-labelledby="atelier-title">
      <div className="grid gap-16 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-5">
          <Reveal>
            <p className="eyebrow text-gold">In the atelier</p>
          </Reveal>
          <RevealText id="atelier-title" text="What is being made." className="display mt-6 text-[clamp(3rem,6vw,5.5rem)]" />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-md text-[0.9375rem] leading-relaxed text-graphite">{collection.description}</p>
          </Reveal>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          {f && (
            <ol className="border-t border-ink/15">
              {f.pieces.map((piece, i) => (
                <li key={piece.name}>
                  <Reveal delay={i * 0.08} className="flex items-baseline gap-6 border-b border-ink/15 py-7">
                    <span className="label-sm w-8 text-gold">{pad(i + 1)}</span>
                    <div className="flex-1">
                      <p className="font-serif text-3xl md:text-4xl">{piece.name}</p>
                      <p className="mt-2 text-[0.875rem] text-graphite">{piece.note}</p>
                    </div>
                    <span className="label-sm hidden text-stone sm:inline">{f.season}</span>
                  </Reveal>
                </li>
              ))}
            </ol>
          )}
          <Reveal delay={0.2} className="mt-16 bg-ink p-8 text-ivory md:p-12">
            <p className="eyebrow text-champagne">Register your interest</p>
            <p className="mt-5 font-serif text-3xl leading-snug">Be the first to see {collection.title.toLowerCase()} when the atelier opens.</p>
            <NewsletterForm className="mt-8" source={`interest-${collection.slug}`} interest={collection.slug} cta="Register" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

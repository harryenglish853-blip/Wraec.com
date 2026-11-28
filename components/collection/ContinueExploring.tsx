import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { TLink } from "@/components/ui/TLink";
import { collections } from "@/lib/catalog";
import { pad } from "@/lib/utils";

export function ContinueExploring({ current }: { current: string }) {
  const others = collections.filter((c) => c.published && c.slug !== current);
  return (
    <section className="gutter bg-parchment py-24 text-ink md:py-32" aria-labelledby="continue-title">
      <Reveal>
        <h2 id="continue-title" className="eyebrow text-stone">
          Continue through the house
        </h2>
      </Reveal>
      <ul className="mt-10 border-t border-ink/15">
        {others.map((c, i) => (
          <li key={c.slug} className="border-b border-ink/15">
            <TLink href={`/collections/${c.slug}`} className="group flex items-baseline gap-6 py-6 md:py-8">
              <span className="label-sm w-8 text-gold">{pad(i + 1)}</span>
              <span className="display flex-1 text-4xl transition-transform duration-700 ease-luxe group-hover:translate-x-3 md:text-6xl">
                {c.title}
              </span>
              <span className="label-sm hidden text-stone md:inline">{c.status === "forthcoming" ? "Forthcoming" : c.kicker}</span>
              <ArrowUpRight className="size-5 self-center transition-transform duration-700 ease-luxe group-hover:rotate-45" strokeWidth={1} />
            </TLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

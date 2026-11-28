import type { ReactNode } from "react";
import { Reveal, RevealText } from "@/components/motion/Reveal";

export type TextSection = { id: string; title: string; body: ReactNode };

/** Long-form page layout for client services and legal documents. */
export function TextPage({
  kicker,
  title,
  intro,
  updated,
  sections,
  aside,
}: {
  kicker: string;
  title: string;
  intro?: ReactNode;
  updated?: string;
  sections: TextSection[];
  aside?: ReactNode;
}) {
  return (
    <div className="bg-ivory pt-32 pb-28 text-ink md:pt-44 md:pb-40">
      <header className="gutter grid gap-8 md:grid-cols-12">
        <div className="md:col-span-8">
          <Reveal>
            <p className="eyebrow text-gold">{kicker}</p>
          </Reveal>
          <RevealText as="h1" text={title} className="display mt-6 text-[clamp(3.25rem,7vw,7rem)]" />
        </div>
        {(intro || updated) && (
          <Reveal className="md:col-span-4 md:self-end" delay={0.2}>
            {intro ? <div className="text-[0.9375rem] leading-relaxed text-graphite">{intro}</div> : null}
            {updated ? <p className="label-sm mt-4 text-stone">Last updated {updated}</p> : null}
          </Reveal>
        )}
      </header>

      <div className="gutter mt-20 grid gap-12 md:mt-28 md:grid-cols-12">
        <nav aria-label="On this page" className="hidden md:col-span-3 md:block">
          <ul className="sticky top-28 space-y-3 border-l border-ink/10 pl-5">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="label-sm link-draw text-graphite hover:text-ink">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
          {aside ? <div className="sticky top-[60vh] mt-12">{aside}</div> : null}
        </nav>
        <div className="space-y-16 md:col-span-7 md:col-start-5">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              {/* Long sections: reveal as soon as any part enters, or they could never reach a fraction of the screen. */}
              <Reveal amount={0.01} y={18}>
                <h2 className="font-serif text-3xl md:text-4xl">{s.title}</h2>
                <div className="prose-luxe mt-6 space-y-4 text-[0.9375rem] leading-[1.8] text-graphite">{s.body}</div>
              </Reveal>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

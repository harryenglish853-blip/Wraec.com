import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { pad } from "@/lib/utils";

const notes = [
  {
    title: "Raised in relief",
    text: "Monograms and wordmarks are embroidered over a padded underlay, so each mark is read in light and shadow rather than colour.",
    image: { src: "/media/products/aesc-monogram-tee-olive-detail.jpg", alt: "Close-up of the raised Æ emblem in Loden" },
  },
  {
    title: "Drawn in seams",
    text: "Curved panels are cut separately and joined with double-stitched seams, giving a simple silhouette its architecture.",
    image: { src: "/media/products/aesc-contour-tee-olive-collar.jpg", alt: "Curved panel seams and ribbed collar of the Æ Contour Tee" },
  },
  {
    title: "Finished at the collar",
    text: "A dense ribbed collar built to hold its shape, and a woven label numbering each piece within its collection.",
    image: { src: "/media/products/aesc-monogram-tee-black-collar.jpg", alt: "The woven Collection 001 label at the collar of a Noir tee" },
  },
];

export function Craft() {
  return (
    <section className="gutter bg-ivory py-28 text-ink md:py-44" aria-labelledby="craft-title">
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-6">
          <Reveal>
            <p className="eyebrow text-gold">Savoir-faire</p>
          </Reveal>
          <RevealText id="craft-title" text="Made slowly, to be kept." className="display mt-6 text-[clamp(3rem,6.4vw,6rem)]" />
        </div>
      </div>
      <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-3 md:gap-8">
        {notes.map((n, i) => (
          <div key={n.title} className={i === 1 ? "md:mt-24" : i === 2 ? "md:mt-48" : undefined}>
            <ParallaxImage image={n.image} sizes="(min-width: 768px) 31vw, 100vw" className="aspect-[4/5]" intensity={5} />
            <Reveal delay={0.1}>
              <div className="mt-6 flex items-baseline gap-4 border-t border-ink/15 pt-5">
                <span className="label-sm text-gold">{pad(i + 1)}</span>
                <h3 className="font-serif text-2xl md:text-[1.75rem]">{n.title}</h3>
              </div>
              <p className="mt-4 max-w-sm text-[0.875rem] leading-relaxed text-graphite">{n.text}</p>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}

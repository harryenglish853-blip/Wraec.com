import { HeaderTone } from "@/components/layout/HeaderTone";
import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink text-ivory">
      <HeaderTone tone="light" />
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-[70vw] leading-none font-light text-ivory/[0.03] select-none md:text-[42vw]"
      >
        Æ
      </span>
      <div className="gutter relative mx-auto max-w-3xl text-center">
        <p className="eyebrow text-champagne">404 — Not found</p>
        <h1 className="display mt-8 text-[clamp(3.5rem,8vw,7rem)]">This door is closed.</h1>
        <p className="mx-auto mt-8 max-w-md text-[0.9375rem] leading-relaxed text-ivory/60">
          The page you are looking for has moved, or never existed. The rest of the house remains open.
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <LinkButton href="/" variant="light">
            Return Home
          </LinkButton>
          <LinkButton href="/collections" variant="outline-light">
            The Collections
          </LinkButton>
        </div>
      </div>
    </div>
  );
}

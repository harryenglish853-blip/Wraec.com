import { CountrySelect } from "@/components/ui/CountrySelect";
import { TLink } from "@/components/ui/TLink";
import { footerNav, site } from "@/lib/site";
import { FooterNewsletter } from "./FooterNewsletter";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-ivory">
      <FooterNewsletter />
      <div className="gutter grid gap-12 pt-16 pb-12 md:grid-cols-12 md:pt-20">
        <div className="md:col-span-4">
          <p className="font-serif text-5xl font-light">Æ</p>
          <p className="mt-6 max-w-xs text-[0.875rem] leading-relaxed text-ivory/60">
            A house of quiet luxury. Garments that speak in relief rather than volume.
          </p>
          <a href={`mailto:${site.email}`} className="eyebrow link-static mt-8 inline-block max-w-full break-all text-ivory/80">
            {site.email}
          </a>
        </div>
        {footerNav.map((col) => (
          <nav key={col.title} aria-label={col.title} className="md:col-span-2">
            <h2 className="eyebrow text-champagne">{col.title}</h2>
            <ul className="mt-6 space-y-3.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <TLink href={l.href} className="link-draw text-[0.875rem] text-ivory/70 transition-colors hover:text-ivory">
                    {l.label}
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="md:col-span-2">
          <h2 className="eyebrow text-champagne">Region</h2>
          <CountrySelect className="mt-6 max-w-full text-ivory" label="Ship to" stacked />
          <p className="mt-4 max-w-[14rem] text-[0.75rem] leading-relaxed text-ivory/45">
            Delivering to North America, Europe and Asia. All prices in US dollars.
          </p>
        </div>
      </div>

      <div className="gutter" aria-hidden>
        <p className="display -mb-[0.16em] w-full text-center text-[25vw] leading-none tracking-[0.04em] text-ivory/[0.06] select-none">
          Wræc
        </p>
      </div>

      <div className="gutter flex flex-col gap-3 border-t border-ivory/10 py-6 text-[0.75rem] text-ivory/45 md:flex-row md:items-center md:justify-between">
        <p>© 2026 {site.legalName}. All rights reserved.</p>
        <p className="eyebrow text-[0.625rem]">{site.tagline}</p>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm, ContactFormWithParams } from "@/components/forms/ContactForm";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { TLink } from "@/components/ui/TLink";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Speak with a Wræc client advisor about an order, sizing or a private appointment.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-ivory pt-32 pb-28 text-ink md:pt-44 md:pb-40">
      <div className="gutter grid gap-16 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-5">
          <Reveal>
            <p className="eyebrow text-gold">Client Services</p>
          </Reveal>
          <RevealText as="h1" text="At your service." className="display mt-6 text-[clamp(3.5rem,7vw,7rem)]" />
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-sm text-[0.9375rem] leading-relaxed text-graphite">
              Our client advisors can help with sizing, an order, a gift or a private appointment.
            </p>
            <dl className="mt-14 space-y-8 border-t border-ink/10 pt-8">
              <div>
                <dt className="label-sm text-stone">Write to us</dt>
                <dd className="mt-2 font-serif text-2xl break-all sm:break-normal">
                  <a href={`mailto:${site.email}`} className="link-draw">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label-sm text-stone">Hours</dt>
                <dd className="mt-2 text-[0.9375rem]">{site.hours}</dd>
              </div>
              <div>
                <dt className="label-sm text-stone">Orders & returns</dt>
                <dd className="mt-2 text-[0.9375rem]">
                  <TLink href="/client-services/shipping-returns" className="link-static">
                    Shipping & Returns
                  </TLink>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
        <Reveal className="md:col-span-6 md:col-start-7 md:pt-16" delay={0.25}>
          <Suspense fallback={<ContactForm />}>
            <ContactFormWithParams />
          </Suspense>
        </Reveal>
      </div>
    </div>
  );
}

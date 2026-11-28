import type { Metadata } from "next";
import { Destinations } from "@/components/layout/Destinations";
import { TextPage } from "@/components/layout/TextPage";
import { TLink } from "@/components/ui/TLink";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: "Complimentary express delivery to the United States, Canada, Europe and Asia — delivery times, duties and complimentary returns.",
  alternates: { canonical: "/client-services/shipping-returns" },
};

// Draft client-services policy — confirm carriers, regions and timings with operations before launch.
export default function ShippingReturnsPage() {
  return (
    <TextPage
      kicker="Client Services"
      title="Shipping & Returns"
      intro={<p>Every order is prepared by hand, wrapped in the house&apos;s signature packaging and sent with complimentary express delivery.</p>}
      updated="28 November 2026"
      sections={[
        {
          id: "delivery",
          title: "Where we deliver",
          body: (
            <>
              <p>
                The house delivers to <strong>the United States, Canada, Europe and Asia</strong>. Delivery is complimentary on every order. Orders are prepared within one to two business days and dispatched by express courier with full tracking; a signature is required on delivery.
              </p>
              <p>
                Choose your destination under “Ship to” — delivery times and duties follow it, and checkout delivers only to that country. Every order is priced and charged in US dollars. If your country is not listed, a <TLink href="/contact">client advisor</TLink> will gladly help.
              </p>
              <Destinations />
            </>
          ),
        },
        {
          id: "duties",
          title: "Duties & taxes",
          body: (
            <>
              <p>Within the European Union, prices include VAT and no customs duties apply.</p>
              <p>For every other destination — the United States, Canada, the United Kingdom, Switzerland, Norway, Iceland and Asia — duties, import taxes and local sales taxes are calculated and settled at checkout, so nothing further is due when your order arrives.</p>
            </>
          ),
        },
        {
          id: "packaging",
          title: "Packaging",
          body: (
            <p>Each piece is folded in tissue, placed in a rigid box debossed with the Æ and sealed with the house ribbon. A handwritten gift note may be requested at checkout.</p>
          ),
        },
        {
          id: "returns",
          title: "Returns & exchanges",
          body: (
            <>
              <p>
                Returns and exchanges are complimentary within <strong>{site.shipping.returnDays} days</strong> of delivery. Pieces must be unworn, unwashed and returned with their original labels and packaging.
              </p>
              <ul>
                <li>Request a return by writing to <a href={`mailto:${site.email}`}>{site.email}</a> with your order number.</li>
                <li>A prepaid return label and courier collection will be arranged for you.</li>
                <li>Refunds are issued to the original method of payment within 10 business days of the return being received.</li>
              </ul>
            </>
          ),
        },
        {
          id: "assistance",
          title: "Assistance",
          body: (
            <p>
              Our client advisors are available {site.hours}. <TLink href="/contact">Contact us</TLink> for help with sizing, an order, or a private appointment.
            </p>
          ),
        },
      ]}
    />
  );
}

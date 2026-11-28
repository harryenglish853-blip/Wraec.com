import type { Metadata } from "next";
import { TextPage } from "@/components/layout/TextPage";
import { TLink } from "@/components/ui/TLink";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: "Complimentary express shipping, duties, delivery times and complimentary returns from the House of Wræc.",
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
          title: "Delivery",
          body: (
            <>
              <p>Shipping is complimentary on every order. Orders are prepared within one to two business days and dispatched by express courier with full tracking.</p>
              <ul>
                <li>Europe and the United Kingdom: 2–4 business days</li>
                <li>United States and Canada: 3–5 business days</li>
                <li>Middle East and Asia-Pacific: 3–6 business days</li>
              </ul>
              <p>A signature is required on delivery. You will receive a confirmation with tracking details as soon as your order leaves the atelier.</p>
            </>
          ),
        },
        {
          id: "duties",
          title: "Duties & taxes",
          body: (
            <p>Prices include VAT where applicable within the European Union. For destinations outside the EU, duties and import taxes are calculated and displayed at checkout so that nothing further is due on delivery.</p>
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

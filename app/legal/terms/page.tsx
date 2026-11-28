import type { Metadata } from "next";
import { TextPage } from "@/components/layout/TextPage";
import { TLink } from "@/components/ui/TLink";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of sale and use for the House of Wræc online boutique.",
  alternates: { canonical: "/legal/terms" },
};

// Template terms — have them reviewed by counsel for each market before launch.
export default function TermsPage() {
  return (
    <TextPage
      kicker="Legal"
      title="Terms & Conditions"
      intro={<p>These terms govern your use of this website and any purchase made through it.</p>}
      updated="28 November 2026"
      sections={[
        {
          id: "use",
          title: "Use of the website",
          body: (
            <p>All content on this website — including photography, the Wræc name and the Æ monogram — belongs to the house and may not be reproduced without written permission.</p>
          ),
        },
        {
          id: "orders",
          title: "Orders",
          body: (
            <>
              <p>An order is an offer to purchase. A contract is formed only when we confirm dispatch by email. We may decline or cancel an order, for example where a piece is no longer available or a pricing error has occurred, in which case any payment is refunded in full.</p>
              <p>Pieces are offered for personal use. Quantities per order may be limited.</p>
            </>
          ),
        },
        {
          id: "prices",
          title: "Prices & payment",
          body: (
            <p>All prices are shown and charged in US dollars (USD), whatever the delivery country; any currency conversion is made by your card issuer. Prices for delivery within the European Union include VAT; elsewhere, applicable taxes and duties are shown and settled at checkout. Payment is taken securely by our payment provider at the time of order.</p>
          ),
        },
        {
          id: "delivery",
          title: "Delivery & returns",
          body: (
            <p>
              We deliver to the United States, Canada, Europe and Asia. Every order is priced and charged in US dollars. Delivery times and our returns policy are described in <TLink href="/client-services/shipping-returns">Shipping & Returns</TLink>. Your statutory rights are not affected.
            </p>
          ),
        },
        {
          id: "liability",
          title: "Liability",
          body: (
            <p>Nothing in these terms limits liability that cannot be limited by law. Otherwise, our liability in connection with any order is limited to the price paid for that order.</p>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          body: (
            <p>
              Questions about these terms may be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}

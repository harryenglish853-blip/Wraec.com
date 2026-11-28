import type { Metadata } from "next";
import { TextPage } from "@/components/layout/TextPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How the House of Wræc collects, uses and protects your personal data.",
  alternates: { canonical: "/legal/privacy" },
};

// Template policy — have it reviewed by counsel for each market before launch.
export default function PrivacyPage() {
  return (
    <TextPage
      kicker="Legal"
      title="Privacy Policy"
      intro={<p>Discretion is part of the house. This policy explains what we collect, why, and the choices you have.</p>}
      updated="28 November 2026"
      sections={[
        {
          id: "who",
          title: "Who we are",
          body: (
            <p>
              This website is operated by {site.legalName} (“the house”, “we”). For any question about your data, write to <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          ),
        },
        {
          id: "collect",
          title: "What we collect",
          body: (
            <ul>
              <li>Details you give us: your name, email address, delivery address and the content of messages you send.</li>
              <li>Order information: the pieces you buy, sizes, and payment confirmation (card details are handled by our payment provider and never stored by us).</li>
              <li>Preferences kept on your own device: your bag, wishlist, delivery country and, in preview mode, your account profile.</li>
            </ul>
          ),
        },
        {
          id: "use",
          title: "How we use it",
          body: (
            <ul>
              <li>To fulfil and deliver your orders and to provide client services.</li>
              <li>To send our correspondence, only where you have asked to receive it.</li>
              <li>To keep the website secure and working as intended.</li>
            </ul>
          ),
        },
        {
          id: "sharing",
          title: "Sharing",
          body: (
            <p>We share data only with the partners required to serve you — payment processing, delivery and email services — under agreements that protect it. We never sell personal data.</p>
          ),
        },
        {
          id: "storage",
          title: "Cookies & local storage",
          body: (
            <p>The website uses one functional cookie, set from your approximate location on your first visit, to preselect your delivery country, and your browser&apos;s local storage to remember your bag, wishlist and delivery country. No advertising cookies are used. You may clear this storage at any time in your browser settings.</p>
          ),
        },
        {
          id: "rights",
          title: "Your rights",
          body: (
            <p>
              Depending on where you live, you may have the right to access, correct, delete or export your data, and to object to or restrict its use. To exercise any of these rights, write to <a href={`mailto:${site.email}`}>{site.email}</a>. You may unsubscribe from our correspondence at any time using the link in each letter.
            </p>
          ),
        },
      ]}
    />
  );
}

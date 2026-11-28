"use client";

import { usePathname } from "next/navigation";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

/** The homepage closes with its own newsletter campaign, so it is omitted there. */
export function FooterNewsletter() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return (
    <div className="gutter grid gap-10 border-b border-ivory/10 py-16 md:grid-cols-12 md:py-20">
      <div className="md:col-span-5">
        <p className="eyebrow text-champagne">Correspondence</p>
        <h2 className="display mt-5 text-4xl md:text-5xl">Letters from the house.</h2>
      </div>
      <NewsletterForm className="md:col-span-6 md:col-start-7 md:self-end" source="footer" />
    </div>
  );
}

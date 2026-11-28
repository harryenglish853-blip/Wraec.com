import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults } from "@/components/search/SearchResults";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the pieces and pages of the House of Wræc.",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <div className="min-h-[80svh] bg-ivory pt-32 pb-28 text-ink md:pt-44 md:pb-40">
      <h1 className="sr-only">Search</h1>
      <Suspense fallback={<SearchResults initialQuery="" />}>
        <SearchResults />
      </Suspense>
    </div>
  );
}

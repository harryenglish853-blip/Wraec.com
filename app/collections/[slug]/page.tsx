import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionPage } from "@/components/pages/CollectionPage";
import { collections, getCollection } from "@/lib/catalog";

export function generateStaticParams() {
  return collections.filter((c) => c.published).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) return {};
  return {
    title: c.status === "forthcoming" ? `${c.title} — Forthcoming` : c.title,
    description: c.description,
    alternates: { canonical: `/collections/${c.slug}` },
    openGraph: { title: `${c.title} — Wræc`, description: c.description, images: [{ url: c.hero.src, width: c.hero.width, height: c.hero.height, alt: c.hero.alt }] },
  };
}

export default async function Page({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();
  return <CollectionPage collection={collection} />;
}

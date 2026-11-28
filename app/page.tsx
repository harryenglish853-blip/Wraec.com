import { CollectionsShowcase } from "@/components/home/CollectionsShowcase";
import { Craft } from "@/components/home/Craft";
import { ChapterLoden, ChapterNoir } from "@/components/home/Editorial";
import { FinalCampaign } from "@/components/home/FinalCampaign";
import { Hero } from "@/components/home/Hero";
import { HouseStory } from "@/components/home/HouseStory";
import { Manifesto } from "@/components/home/Manifesto";
import { SignatureGallery } from "@/components/home/SignatureGallery";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Wræc",
  alternateName: "Wraec",
  url: site.url,
  logo: `${site.url}/icon.png`,
  description: site.description,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Manifesto />
      <ChapterNoir />
      <ChapterLoden />
      <CollectionsShowcase />
      <HouseStory />
      <SignatureGallery />
      <Craft />
      <FinalCampaign />
    </>
  );
}

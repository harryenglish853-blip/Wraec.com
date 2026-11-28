import { CollectionsShowcase } from "@/components/home/CollectionsShowcase";
import { Craft } from "@/components/home/Craft";
import { ChapterEcru, ChapterLoden, ChapterNoir } from "@/components/home/Editorial";
import { FinalCampaign } from "@/components/home/FinalCampaign";
import { CampaignFilm } from "@/components/home/CampaignFilm";
import { HouseStory } from "@/components/home/HouseStory";
import { Manifesto } from "@/components/home/Manifesto";
import { RackHero } from "@/components/home/RackHero";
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
      <RackHero />
      <Manifesto />
      <CampaignFilm />
      <ChapterNoir />
      <ChapterLoden />
      <ChapterEcru />
      <CollectionsShowcase />
      <HouseStory />
      <SignatureGallery />
      <Craft />
      <FinalCampaign />
    </>
  );
}

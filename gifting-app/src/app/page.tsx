import { ConciergeCallout } from "@/components/ConciergeCallout";
import { ExperienceShowcase } from "@/components/ExperienceShowcase";
import { GiftCollections } from "@/components/GiftCollections";
import { GiftFinder } from "@/components/GiftFinder";
import { HeroSection } from "@/components/Hero";
import { Newsletter } from "@/components/Newsletter";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="px-6 pb-24">
      <HeroSection />
      <GiftFinder />
      <GiftCollections />
      <ExperienceShowcase />
      <Testimonials />
      <ConciergeCallout />
      <Newsletter />
    </div>
  );
}

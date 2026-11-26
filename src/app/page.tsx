import { AgentPreview, BrandIntro, EnquiryCTA, FeaturedListings, Hero, LocationsSection } from "@/components/home";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <FeaturedListings />
      <BrandIntro />
      <LocationsSection />
      <AgentPreview />
      <EnquiryCTA />
    </main>
  );
}

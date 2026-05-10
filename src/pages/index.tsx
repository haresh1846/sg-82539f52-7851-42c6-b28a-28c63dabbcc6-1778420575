import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { FeaturedProperties } from "@/components/FeaturedProperties";
import { PropertyMap } from "@/components/PropertyMap";
import { MortgageCalculator } from "@/components/MortgageCalculator";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";

export default function Home() {
  return (
    <>
      <SEO
        title="Skyline Estates - Luxury Real Estate & Premium Properties"
        description="Discover exclusive luxury estates, penthouses, and villas. Browse premium properties curated for discerning clients."
        image="/og-image.png"
      />
      <Navigation />
      <main className="pt-20">
        <Hero />
        <FeaturedProperties />
        <PropertyMap />
        <MortgageCalculator />
        <WhyChooseUs />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
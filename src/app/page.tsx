import { HeroSection } from "@/components/home/hero-section"
import { GenderSplitSection } from "@/components/home/gender-split-section"
import { WhyUsSection } from "@/components/home/why-us-section"
import { Product3DCarousel } from "@/components/home/product-3d-carousel"
import { PremiumTestimonialsSection } from "@/components/home/premium-testimonials-section"
import { FinalCTASection } from "@/components/home/final-cta-section"

export default function Home() {
  return (
    <main>
      <HeroSection />
      <GenderSplitSection />
      <WhyUsSection />
      <Product3DCarousel />
      <PremiumTestimonialsSection />
      <FinalCTASection />
    </main>
  )
}

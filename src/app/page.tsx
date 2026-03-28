import { HeroSection } from "@/components/home/hero-section"
import { GenderSplitSection } from "@/components/home/gender-split-section"
import { BeforeAfterSlider } from "@/components/home/before-after-slider"
import { FeaturedProductsCarousel } from "@/components/home/featured-products-carousel"
import { FounderNoteSection } from "@/components/home/founder-note-section"

export default function Home() {
  return (
    <main>
      <HeroSection />
      <GenderSplitSection />
      <BeforeAfterSlider />
      <FeaturedProductsCarousel />
      <FounderNoteSection />
    </main>
  )
}

import { HeroSection } from "@/components/home/hero-section"
import { ProblemSection } from "@/components/home/problem-section"
import { SolutionSection } from "@/components/home/solution-section"
import { BenefitsSection } from "@/components/home/benefits-section"
import { HowItWorksSection } from "@/components/home/how-it-works-section"
import { SocialProofSection } from "@/components/home/social-proof-section"
import { FAQSection } from "@/components/home/faq-section"
import { SecondaryProductsSection } from "@/components/home/secondary-products-section"
import { FinalCTASection } from "@/components/home/final-cta-section"

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <BenefitsSection />
      <HowItWorksSection />
      <SocialProofSection />
      <FAQSection />
      <SecondaryProductsSection />
      <FinalCTASection />
    </main>
  )
}

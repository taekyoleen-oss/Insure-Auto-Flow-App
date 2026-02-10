import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ProductsSection } from "@/components/products-section"
import { MLAutoFlowSection } from "@/components/ml-auto-flow-section"
import { FeaturesSection } from "@/components/features-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { ExamplesSection } from "@/components/examples-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <ProductsSection />
      <MLAutoFlowSection />
      <FeaturesSection />
      <HowItWorksSection />
      <ExamplesSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  )
}

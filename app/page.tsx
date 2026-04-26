import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { StatsTicker } from '@/components/stats-ticker'
import { BenefitsSection } from '@/components/benefits-section'
import { HowItWorks } from '@/components/how-it-works'
import { TestimonialsSection } from '@/components/testimonials-section'
import { FaqSection } from '@/components/faq-section'
import { CtaBanner } from '@/components/cta-banner'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StatsTicker />
      <HowItWorks />
      <BenefitsSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaBanner />
      <Footer />
    </main>
  )
}

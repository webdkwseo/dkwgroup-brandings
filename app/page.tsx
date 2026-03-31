import { Hero } from "@/components/hero"
import { BrandsSection } from "@/components/brands-section"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Hero />
      <BrandsSection />
      <CtaSection />
      <Footer />
    </main>
  )
}

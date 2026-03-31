import { Hero } from "@/components/hero"
import { BrandsSection } from "@/components/brands-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Hero />
      <BrandsSection />
      <Footer />
    </main>
  )
}

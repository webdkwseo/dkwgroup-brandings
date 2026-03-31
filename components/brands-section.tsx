"use client"

import { motion } from "framer-motion"
import { BrandCard } from "./brand-card"

const brands = [
  {
    name: "DKW Group",
    tagline: "Agencja Kreatywna",
    description: "Chcesz, aby Twoja marka była widoczna w internecie i angażowała odbiorców? DKW Group to agencja kreatywna specjalizująca się w produkcji filmów reklamowych, podcastów, transmisji live oraz kompleksowym marketingu w social media.",
    services: ["Video Production", "Social Media", "Marketing", "Live Streaming"],
    href: "https://dkwgroup.net"
  },
  {
    name: "Podcast Katowice",
    tagline: "Studio Nagrań",
    description: "Po prostu usiądź i zacznij mówić. O kamery, światło i dźwięk zadbamy my. Profesjonalne studio nagrań wideo i podcast w centrum Katowic — gotowe do pracy od zaraz.",
    services: ["Studio Audio", "Nagrania Wideo", "Postprodukcja", "Montaż"],
    href: "https://podcastkatowice.pl"
  },
  {
    name: "WebDKW",
    tagline: "Strony WWW & Analityka",
    description: "Tworzymy strony i platformy w oparciu o dane i analitykę. Regularnie raportujemy wyniki i dbamy o spokojną, relacyjną współpracę opartą na zaufaniu. Strony, które sprzedają. Dane, które zarabiają.",
    services: ["Web Development", "SEO", "Google Analytics", "Kampanie Ads"],
    href: "https://webdkw.net"
  }
]

export function BrandsSection() {
  return (
    <section className="px-6 py-20 md:py-32">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-sm text-muted-foreground uppercase tracking-widest mb-4">
            Nasze Marki
          </h2>
          <p className="text-3xl md:text-4xl font-bold text-foreground max-w-2xl text-balance">
            Kompleksowe rozwiązania kreatywne i technologiczne dla Twojego biznesu
          </p>
        </motion.div>
        
        <div className="space-y-6">
          {brands.map((brand, index) => (
            <BrandCard key={brand.name} {...brand} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

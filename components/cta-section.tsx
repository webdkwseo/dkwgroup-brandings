"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function CtaSection() {
  return (
    <section className="px-6 md:px-12 lg:px-20 py-20 md:py-32 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-accent rounded-sm px-10 md:px-16 py-16 md:py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-10"
        >
          <div className="max-w-xl">
            <p className="text-accent-foreground/70 text-xs uppercase tracking-[0.35em] font-semibold mb-5">
              Bezpłatna Konsultacja
            </p>
            <h2 className="text-3xl md:text-5xl font-bold font-mono text-accent-foreground leading-tight text-balance">
              Porozmawiajmy o Twoim projekcie.
            </h2>
            <p className="mt-5 text-accent-foreground/80 text-base leading-relaxed text-pretty">
              Bez zobowiązań. Doradzimy, zaproponujemy strategię i pokażemy,
              jak DKW Group może pomóc Twojej marce rosnąć.
            </p>
          </div>

          <div className="flex flex-col gap-4 shrink-0">
            <Link
              href="mailto:contact.dkwgroup@gmail.com"
              className="inline-flex items-center gap-2 bg-accent-foreground text-accent text-sm font-bold uppercase tracking-widest px-7 py-4 rounded-sm hover:bg-accent-foreground/90 transition-colors duration-300 whitespace-nowrap"
            >
              Napisz do nas
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+48517957875"
              className="text-center text-sm text-accent-foreground/70 hover:text-accent-foreground transition-colors duration-300"
            >
              +48 517 957 875
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

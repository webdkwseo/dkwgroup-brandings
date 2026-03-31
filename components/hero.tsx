"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

const stats = [
  { value: "+10 mln", label: "wyświetleń organicznych" },
  { value: "+450 tys.", label: "subskrybentów na kanałach" },
  { value: "3", label: "wyspecjalizowane marki" },
]

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-between px-6 md:px-12 lg:px-20 pt-16 pb-12 relative overflow-hidden">
      {/* Background image with dark overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/background-un81SvZ8R4QoZWHeV4hOsqxxrk8Qq7.avif"
          alt=""
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-background/85" />
        {/* Subtle orange tint top-right */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.7_0.19_41/0.08),transparent_55%)]" />
      </div>

      {/* Nav */}
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex items-center justify-between"
      >
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DKWinverted-CmPdP9yraPmc3vNh0nE0gMBj9xQvhf.webp"
          alt="DKW Group"
          width={120}
          height={40}
          className="object-contain"
        />
        <Link
          href="mailto:contact.dkwgroup@gmail.com"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 tracking-wide"
        >
          Skontaktuj się &rarr;
        </Link>
      </motion.nav>

      {/* Main headline */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-6xl mt-12">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-[#F97316] text-xs uppercase tracking-[0.35em] font-semibold mb-8"
        >
          Agencja Kreatywna — Katowice
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-mono text-[clamp(3rem,10vw,9rem)] font-bold leading-[0.9] tracking-tight text-balance"
        >
          <span className="text-foreground">WIDEO,</span>
          <br />
          <span className="text-foreground">SOCIAL</span>
          <span className="text-[#F97316]">.</span>
          <br />
          <span className="text-foreground">INTERNET</span>
          <span className="text-muted-foreground font-light">.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 text-muted-foreground text-base md:text-lg max-w-xl leading-relaxed text-pretty"
        >
          Chcesz, aby Twoja marka była widoczna w internecie i angażowała
          odbiorców? DKW Group to agencja kreatywna specjalizująca się
          w produkcji filmów reklamowych, podcastach, transmisji live
          oraz kompleksowym marketingu w social media.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Link
            href="https://dkwgroup.net"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#F97316] text-white text-sm font-semibold px-6 py-3 hover:bg-[#F97316]/90 transition-colors duration-300"
          >
            Zobacz nasze projekty
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="mailto:contact.dkwgroup@gmail.com"
            className="inline-flex items-center gap-2 border border-border text-foreground text-sm font-semibold px-6 py-3 hover:border-[#F97316] hover:text-[#F97316] transition-colors duration-300"
          >
            Bezpłatna konsultacja
          </Link>
        </motion.div>
      </div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="relative z-10 mt-16 pt-8 border-t border-border grid grid-cols-3 gap-6"
      >
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="text-xl md:text-3xl font-bold font-mono text-foreground">
              {stat.value}
            </p>
            <p className="text-xs text-muted-foreground mt-1 tracking-wide">
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  )
}

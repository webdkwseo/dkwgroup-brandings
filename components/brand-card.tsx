"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface Service {
  label: string
  description: string
}

interface BrandCardProps {
  name: string
  tagline: string
  description: string
  pitch: string
  services: Service[]
  href: string
  index: number
  accentLabel?: string
  logoSrc?: string
  logoAlt?: string
  logoWidth?: number
  logoHeight?: number
}

export function BrandCard({
  name,
  tagline,
  description,
  pitch,
  services,
  href,
  index,
  accentLabel,
  logoSrc,
  logoAlt,
  logoWidth = 140,
  logoHeight = 44,
}: BrandCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <article className="group border border-border bg-card overflow-hidden hover:border-[#F97316]/40 transition-colors duration-500">
        {/* Top bar */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-border">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono text-muted-foreground tracking-widest uppercase">
              0{index + 1}
            </span>
            {accentLabel && (
              <span className="text-[10px] font-semibold text-[#F97316] uppercase tracking-widest border border-[#F97316]/30 px-2 py-0.5">
                {accentLabel}
              </span>
            )}
          </div>
          <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-[#F97316] transition-colors duration-300 font-mono"
          >
            {href.replace("https://", "")}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="px-8 py-10 grid md:grid-cols-2 gap-10">
          {/* Left: logo/name + description */}
          <div className="flex flex-col justify-between gap-8">
            <div>
              {logoSrc ? (
                <div className="mb-4">
                  <Image
                    src={logoSrc}
                    alt={logoAlt ?? name}
                    width={logoWidth}
                    height={logoHeight}
                    className="object-contain object-left"
                  />
                </div>
              ) : (
                <h2 className="text-3xl md:text-4xl font-bold font-mono text-foreground tracking-tight group-hover:text-[#F97316] transition-colors duration-300 mb-2">
                  {name}
                </h2>
              )}
              <p className="text-sm text-muted-foreground uppercase tracking-[0.25em]">
                {tagline}
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed text-pretty">
                {description}
              </p>
              <p className="text-foreground font-semibold leading-relaxed text-pretty border-l-2 border-[#F97316] pl-4">
                {pitch}
              </p>
            </div>

            <Link
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start inline-flex items-center gap-2 bg-[#F97316] text-white text-xs font-bold uppercase tracking-widest px-5 py-3 hover:bg-[#F97316]/90 transition-colors duration-300"
            >
              Odwiedź stronę
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Right: services */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-semibold mb-5">
              Zakres usług
            </p>
            {services.map((service, i) => (
              <div
                key={service.label}
                className="flex gap-4 py-3 border-b border-border last:border-0"
              >
                <span className="text-[10px] font-mono text-[#F97316] mt-0.5 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {service.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </article>
    </motion.div>
  )
}

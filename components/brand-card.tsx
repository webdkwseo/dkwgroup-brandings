"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

interface BrandCardProps {
  name: string
  tagline: string
  description: string
  services: string[]
  href: string
  index: number
}

export function BrandCard({ name, tagline, description, services, href, index }: BrandCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link 
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group block"
      >
        <article className="relative p-8 md:p-12 bg-card border border-border rounded-2xl transition-all duration-500 hover:border-muted-foreground/50 hover:bg-secondary/50">
          {/* Number indicator */}
          <span className="absolute top-6 right-6 text-sm text-muted-foreground font-mono">
            0{index + 1}
          </span>
          
          <div className="space-y-6">
            {/* Brand name */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                {name}
              </h2>
              <p className="text-sm text-muted-foreground mt-1 uppercase tracking-wider">
                {tagline}
              </p>
            </div>
            
            {/* Description */}
            <p className="text-muted-foreground leading-relaxed max-w-xl text-pretty">
              {description}
            </p>
            
            {/* Services */}
            <div className="flex flex-wrap gap-2">
              {services.map((service) => (
                <span 
                  key={service}
                  className="px-3 py-1 text-xs bg-secondary text-secondary-foreground rounded-full"
                >
                  {service}
                </span>
              ))}
            </div>
            
            {/* Link indicator */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
              <span>Odwiedź stronę</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  )
}

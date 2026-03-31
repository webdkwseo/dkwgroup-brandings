"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin } from "lucide-react"
import Link from "next/link"

const brands = [
  { name: "DKW Group", href: "https://dkwgroup.net", description: "Video & Marketing" },
  { name: "Podcast Katowice", href: "https://podcastkatowice.pl", description: "Studio Nagrań" },
  { name: "WebDKW", href: "https://webdkw.net", description: "Strony & Analityka" },
]

const contacts = [
  { icon: Mail, label: "contact.dkwgroup@gmail.com", href: "mailto:contact.dkwgroup@gmail.com" },
  { icon: Phone, label: "+48 517 957 875 (Dawid)", href: "tel:+48517957875" },
  { icon: Phone, label: "+48 881 046 689 (Kamil)", href: "tel:+48881046689" },
  { icon: MapPin, label: "ul. Krasińskiego 29, Katowice", href: null },
]

export function Footer() {
  return (
    <footer className="border-t border-border px-6 md:px-12 lg:px-20 py-16 md:py-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-3 gap-12 md:gap-8"
        >
          {/* Brand */}
          <div className="space-y-5">
            <div>
              <span className="text-xl font-bold font-mono tracking-tight text-foreground">
                DKW<span className="text-[#F97316]">.</span>
              </span>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">
                Group
              </p>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Zespół profesjonalistów specjalizujących się w produkcji wideo,
              marketingu internetowym i tworzeniu angażujących treści, które
              pomagają markom wyróżnić się na rynku.
            </p>
          </div>

          {/* Brands */}
          <div className="space-y-5">
            <h4 className="text-[10px] text-muted-foreground uppercase tracking-[0.3em] font-semibold">
              Marki
            </h4>
            <ul className="space-y-4">
              {brands.map((brand) => (
                <li key={brand.name}>
                  <Link
                    href={brand.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between"
                  >
                    <span className="text-foreground text-sm group-hover:text-[#F97316] transition-colors duration-300">
                      {brand.name}
                    </span>
                    <span className="text-muted-foreground text-xs">
                      {brand.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-5">
            <h4 className="text-[10px] text-muted-foreground uppercase tracking-[0.3em] font-semibold">
              Kontakt
            </h4>
            <ul className="space-y-3">
              {contacts.map((contact) => (
                <li key={contact.label} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <contact.icon className="w-4 h-4 mt-0.5 shrink-0" />
                  {contact.href ? (
                    <a
                      href={contact.href}
                      className="hover:text-foreground transition-colors duration-300"
                    >
                      {contact.label}
                    </a>
                  ) : (
                    <span>{contact.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground"
        >
          <p>© {new Date().getFullYear()} DKW Group. Wszystkie prawa zastrzeżone.</p>
          <p className="font-mono tracking-wider">
            POWERED BY <span className="text-[#F97316]">DKWGROUP.NET</span>
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

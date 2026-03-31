"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin } from "lucide-react"
import Link from "next/link"

const links = [
  { name: "DKW Group", href: "https://dkwgroup.net" },
  { name: "Podcast Katowice", href: "https://podcastkatowice.pl" },
  { name: "WebDKW", href: "https://webdkw.net" },
]

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-16 md:py-24">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-3 gap-12 md:gap-8"
        >
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              <span className="text-foreground">DKW</span>
              <span className="text-muted-foreground font-light ml-1">Group</span>
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Wideo, Social Media i Marketing Internetowy — kompleksowe rozwiązania dla Twojej marki.
            </p>
          </div>
          
          {/* Links */}
          <div className="space-y-4">
            <h4 className="text-sm text-muted-foreground uppercase tracking-widest">
              Marki
            </h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-accent transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-sm text-muted-foreground uppercase tracking-widest">
              Kontakt
            </h4>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4" />
                <a 
                  href="mailto:contact.dkwgroup@gmail.com"
                  className="hover:text-foreground transition-colors duration-300"
                >
                  contact.dkwgroup@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4" />
                <a 
                  href="tel:+48517957875"
                  className="hover:text-foreground transition-colors duration-300"
                >
                  +48 517 957 875
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4" />
                <span>Katowice, Polska</span>
              </li>
            </ul>
          </div>
        </motion.div>
        
        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground"
        >
          <p>© {new Date().getFullYear()} DKW Group. Wszystkie prawa zastrzeżone.</p>
          <p>Katowice, Polska</p>
        </motion.div>
      </div>
    </footer>
  )
}

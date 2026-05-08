'use client'

import { motion } from 'framer-motion'

export function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-gold/10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center"
        >
          {/* Logo */}
          <h2 className="font-serif text-2xl tracking-[0.3em] text-gold mb-4">
            MAISON CÉLESTE
          </h2>
          
          <p className="text-muted-foreground text-sm max-w-md mb-8 font-[var(--font-cormorant)]">
            Elevating the art of pâtisserie since 2015. Each creation is a 
            testament to our commitment to excellence.
          </p>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <a href="#gallery" className="text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-gold transition-colors">
              Gallery
            </a>
            <a href="#collections" className="text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-gold transition-colors">
              Collections
            </a>
            <a href="#atelier" className="text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-gold transition-colors">
              Atelier
            </a>
            <a href="#contact" className="text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-gold transition-colors">
              Contact
            </a>
          </div>

          {/* Divider */}
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent mb-8" />

          {/* Copyright */}
          <p className="text-muted-foreground/60 text-xs tracking-wide">
            © {new Date().getFullYear()} Maison Céleste. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import dynamic from 'next/dynamic'

const LuxuryCanvas = dynamic(
  () => import('./luxury-canvas').then((mod) => mod.LuxuryCanvas),
  { 
    ssr: false,
    loading: () => (
      <div className="w-full aspect-square max-w-md mx-auto flex items-center justify-center">
        <div className="w-16 h-16 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
      </div>
    ),
  }
)

export function HeroSection() {
  return (
    <section id="gallery" className="min-h-screen flex flex-col items-center justify-center relative px-4 pt-24 pb-12">
      {/* Ambient background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gold/3 rounded-full blur-[80px]" />
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="text-center mb-8 md:mb-12"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-gold/60 text-xs tracking-[0.4em] uppercase mb-4"
        >
          Welcome to
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-[0.1em] text-foreground mb-4"
        >
          Maison Céleste
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="text-muted-foreground text-lg md:text-xl font-[var(--font-cormorant)] tracking-wide max-w-xl mx-auto"
        >
          Where confectionery becomes art
        </motion.p>
      </motion.div>

      {/* 3D Canvas */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="w-full max-w-2xl"
      >
        <LuxuryCanvas />
      </motion.div>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="text-center text-gold/40 text-sm tracking-[0.2em] uppercase mt-8"
      >
        Scroll to explore our collection
      </motion.p>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.7 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center"
        >
          <ChevronDown className="w-6 h-6 text-gold/40" />
        </motion.div>
      </motion.div>

      {/* Decorative lines */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:block">
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 200 }}
          transition={{ duration: 1, delay: 2 }}
          className="w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent"
        />
      </div>
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block">
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 200 }}
          transition={{ duration: 1, delay: 2 }}
          className="w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent"
        />
      </div>
    </section>
  )
}

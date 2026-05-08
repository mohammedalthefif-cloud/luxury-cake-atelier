'use client'

import { motion } from 'framer-motion'
import { Eye, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Cake } from '@/lib/cake-data'

interface CakePedestalProps {
  cake: Cake
  index: number
  onSelect: (cake: Cake) => void
}

export function CakePedestal({ cake, index, onSelect }: CakePedestalProps) {
  const isEven = index % 2 === 0

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 relative">
      {/* Background accent */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.03 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className={`absolute ${isEven ? 'right-0' : 'left-0'} top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-radial from-gold/20 to-transparent blur-3xl`}
        />
      </div>

      <div className={`max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center ${isEven ? '' : 'md:direction-rtl'}`}>
        {/* Image Pedestal */}
        <motion.div
          initial={{ opacity: 0, x: isEven ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-100px' }}
          className={`relative ${isEven ? '' : 'md:order-2'}`}
        >
          {/* Pedestal frame */}
          <div className="relative aspect-[4/5] max-w-md mx-auto">
            {/* Decorative border */}
            <div className="absolute inset-0 border border-gold/30 rounded-sm" />
            <div className="absolute inset-2 border border-gold/20 rounded-sm" />
            
            {/* Image container */}
            <div className="absolute inset-4 bg-marble-light rounded-sm overflow-hidden">
              {/* [!! REPLACE_WITH_PRODUCTION_CAKE_IMAGE !!] */}
              <div className="w-full h-full bg-gradient-to-br from-marble-dark via-marble-light to-marble-dark flex items-center justify-center">
                <div className="text-center">
                  <Sparkles className="w-12 h-12 text-gold/40 mx-auto mb-4" />
                  <p className="text-gold/40 text-xs tracking-[0.2em] uppercase">
                    {cake.name}
                  </p>
                </div>
              </div>
            </div>

            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold/50" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-gold/50" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-gold/50" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold/50" />
          </div>

          {/* Pedestal base */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-2 bg-gradient-to-r from-transparent via-gold/30 to-transparent"
          />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: isEven ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-100px' }}
          className={`space-y-6 ${isEven ? '' : 'md:order-1 md:text-right'}`}
        >
          {/* Collection badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <span className="text-gold/60 text-xs tracking-[0.3em] uppercase">
              {cake.collection}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide text-foreground"
          >
            {cake.name}
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="text-muted-foreground text-lg leading-relaxed max-w-md font-[var(--font-cormorant)]"
          >
            {cake.shortDescription}
          </motion.p>

          {/* Price */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            viewport={{ once: true }}
            className="text-gold text-2xl font-serif"
          >
            {cake.price}
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <Button
              onClick={() => onSelect(cake)}
              variant="outline"
              className="group border-gold/40 text-gold hover:bg-gold hover:text-[#050505] rounded-none px-8 py-6 text-sm tracking-[0.15em] uppercase transition-all duration-500"
            >
              <Eye className="w-4 h-4 mr-3 group-hover:scale-110 transition-transform" />
              View Details
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

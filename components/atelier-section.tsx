'use client'

import { motion } from 'framer-motion'
import { Award, Gem, Clock, Users } from 'lucide-react'

const features = [
  {
    icon: Award,
    title: 'Master Artisans',
    description: 'Our pâtissiers train for years in the finest European ateliers before joining Maison Céleste.',
  },
  {
    icon: Gem,
    title: 'Rare Ingredients',
    description: 'We source only the most exceptional ingredients from trusted purveyors worldwide.',
  },
  {
    icon: Clock,
    title: 'Time-Honored Craft',
    description: 'Each creation requires days of meticulous preparation, ensuring unparalleled quality.',
  },
  {
    icon: Users,
    title: 'Bespoke Service',
    description: 'Every piece is crafted to your specifications with personalized consultation.',
  },
]

export function AtelierSection() {
  return (
    <section id="atelier" className="py-24 md:py-32 px-4 relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, var(--gold) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gold/60 text-xs tracking-[0.4em] uppercase"
          >
            The Atelier
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide text-foreground mt-4 mb-6"
          >
            Crafted with Devotion
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto font-[var(--font-cormorant)]"
          >
            At Maison Céleste, we believe that a cake is not merely dessert—it is an 
            experience, a memory, a work of art that celebrates life&apos;s most precious moments.
          </motion.p>
        </motion.div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              viewport={{ once: true }}
              className="group text-center p-6 border border-gold/10 hover:border-gold/30 transition-colors duration-500"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-gold/20 mb-6 group-hover:border-gold/40 transition-colors"
              >
                <feature.icon className="w-7 h-7 text-gold/70 group-hover:text-gold transition-colors" />
              </motion.div>
              <h3 className="text-lg font-serif tracking-wide text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Decorative divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="w-full max-w-md mx-auto h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent mt-16 md:mt-24"
        />
      </div>
    </section>
  )
}

'use client'

import { useState } from 'react'
import { LuxuryLoader } from '@/components/luxury-loader'
import { FloatingNav } from '@/components/floating-nav'
import { HeroSection } from '@/components/hero-section'
import { CakePedestal } from '@/components/cake-pedestal'
import { CakeDrawer } from '@/components/cake-drawer'
import { AtelierSection } from '@/components/atelier-section'
import { ContactSection } from '@/components/contact-section'
import { Footer } from '@/components/footer'
import { cakes, type Cake } from '@/lib/cake-data'
import { motion } from 'framer-motion'

export default function Home() {
  const [selectedCake, setSelectedCake] = useState<Cake | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleCakeSelect = (cake: Cake) => {
    setSelectedCake(cake)
    setDrawerOpen(true)
  }

  const handleDrawerClose = () => {
    setDrawerOpen(false)
    setTimeout(() => setSelectedCake(null), 300)
  }

  return (
    <main className="min-h-screen bg-[#050505]">
      {/* Luxury Loader */}
      <LuxuryLoader />

      {/* Floating Navigation */}
      <FloatingNav />

      {/* Hero Section with 3D Canvas */}
      <HeroSection />

      {/* Collections Section Header */}
      <section id="collections" className="py-16 md:py-24 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-gold/60 text-xs tracking-[0.4em] uppercase">
            Our Masterpieces
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide text-foreground mt-4 mb-6">
            The Collection
          </h2>
          <p className="text-muted-foreground text-lg font-[var(--font-cormorant)]">
            Each piece in our collection represents months of research, development, 
            and refinement. Discover cakes that transcend the ordinary.
          </p>
        </motion.div>
      </section>

      {/* Cake Pedestals - Exhibition Style */}
      <div className="relative">
        {/* Vertical line decoration */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/10 to-transparent hidden lg:block" />

        {cakes.map((cake, index) => (
          <CakePedestal
            key={cake.id}
            cake={cake}
            index={index}
            onSelect={handleCakeSelect}
          />
        ))}
      </div>

      {/* Atelier Section */}
      <AtelierSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Cake Detail Drawer */}
      <CakeDrawer
        cake={selectedCake}
        open={drawerOpen}
        onClose={handleDrawerClose}
      />
    </main>
  )
}

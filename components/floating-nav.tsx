'use client'

import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

const navLinks = [
  { name: 'Gallery', href: '#gallery' },
  { name: 'Collections', href: '#collections' },
  { name: 'Atelier', href: '#atelier' },
  { name: 'Contact', href: '#contact' },
]

export function FloatingNav() {
  const [isVisible, setIsVisible] = useState(true)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { scrollY } = useScroll()
  const [lastScrollY, setLastScrollY] = useState(0)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (latest < 100) {
      setIsVisible(true)
    } else if (latest > lastScrollY) {
      setIsVisible(false)
    } else {
      setIsVisible(true)
    }
    setLastScrollY(latest)
  })

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:py-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between backdrop-blur-md bg-[#050505]/80 border border-gold/20 rounded-full px-6 py-3 md:py-4">
            {/* Logo */}
            <a href="#" className="font-serif text-lg md:text-xl tracking-[0.2em] text-gold">
              MC
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm tracking-[0.15em] uppercase text-foreground/70 hover:text-gold transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Button
                variant="outline"
                className="border-gold/50 text-gold hover:bg-gold hover:text-[#050505] rounded-full px-6 text-xs tracking-[0.15em] uppercase transition-all duration-300"
              >
                Book Appointment
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gold p-2"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ 
          opacity: isMenuOpen ? 1 : 0, 
          y: isMenuOpen ? 0 : -20,
          pointerEvents: isMenuOpen ? 'auto' : 'none'
        }}
        transition={{ duration: 0.3 }}
        className="fixed inset-x-4 top-20 z-40 md:hidden"
      >
        <div className="backdrop-blur-xl bg-[#050505]/95 border border-gold/20 rounded-2xl p-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="block text-center text-lg tracking-[0.15em] uppercase text-foreground/70 hover:text-gold transition-colors duration-300 py-2"
            >
              {link.name}
            </a>
          ))}
          <Button
            variant="outline"
            className="w-full border-gold/50 text-gold hover:bg-gold hover:text-[#050505] rounded-full py-4 text-sm tracking-[0.15em] uppercase transition-all duration-300 mt-4"
          >
            Book Appointment
          </Button>
        </div>
      </motion.div>
    </>
  )
}

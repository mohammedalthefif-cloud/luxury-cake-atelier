'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Instagram } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left column - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <span className="text-gold/60 text-xs tracking-[0.4em] uppercase">
                Visit Us
              </span>
              <h2 className="font-serif text-4xl md:text-5xl tracking-wide text-foreground mt-4 mb-6">
                The Atelier
              </h2>
              <p className="text-muted-foreground text-lg font-[var(--font-cormorant)]">
                Experience our creations in person at our flagship atelier, 
                where every visit becomes a journey through the art of pâtisserie.
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-gold/70" />
                </div>
                <div>
                  <p className="text-foreground">42 Rue de la Pâtisserie</p>
                  <p className="text-muted-foreground text-sm">Beverly Hills, CA 90210</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-gold/70" />
                </div>
                <div>
                  <p className="text-foreground">Tuesday – Saturday</p>
                  <p className="text-muted-foreground text-sm">10:00 AM – 7:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-gold/70" />
                </div>
                <div>
                  <p className="text-foreground">+1 (310) 555-CAKE</p>
                  <p className="text-muted-foreground text-sm">By appointment only</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-gold/70" />
                </div>
                <div>
                  <p className="text-foreground">atelier@maisonceleste.com</p>
                  <p className="text-muted-foreground text-sm">Consultations & inquiries</p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-4 pt-4">
              <a
                href="#"
                className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center hover:border-gold/50 hover:bg-gold/5 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-gold/70" />
              </a>
            </div>
          </motion.div>

          {/* Right column - Appointment form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-marble-light border border-gold/10 p-8 md:p-10"
          >
            <h3 className="font-serif text-2xl tracking-wide text-foreground mb-2">
              Book a Consultation
            </h3>
            <p className="text-muted-foreground text-sm mb-8">
              Begin your bespoke experience with a private consultation.
            </p>

            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-[#050505] border border-gold/20 rounded-none px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-gold/50 focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-[#050505] border border-gold/20 rounded-none px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-gold/50 focus:outline-none transition-colors"
                    placeholder="Your surname"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full bg-[#050505] border border-gold/20 rounded-none px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-gold/50 focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                  Occasion
                </label>
                <select className="w-full bg-[#050505] border border-gold/20 rounded-none px-4 py-3 text-foreground focus:border-gold/50 focus:outline-none transition-colors appearance-none">
                  <option value="">Select an occasion</option>
                  <option value="wedding">Wedding</option>
                  <option value="anniversary">Anniversary</option>
                  <option value="birthday">Birthday Celebration</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="other">Other Special Occasion</option>
                </select>
              </div>

              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-[#050505] border border-gold/20 rounded-none px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-gold/50 focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your vision..."
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gold text-[#050505] hover:bg-gold-light rounded-none py-6 text-sm tracking-[0.2em] uppercase font-medium transition-all duration-500"
              >
                Request Appointment
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

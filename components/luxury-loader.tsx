'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export function LuxuryLoader() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setIsLoading(false), 500)
          return 100
        }
        return prev + Math.random() * 15 + 5
      })
    }, 150)

    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505]"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="font-serif text-3xl md:text-5xl tracking-[0.3em] text-gold mb-2">
              MAISON CÉLESTE
            </h1>
            <p className="text-muted-foreground text-sm tracking-[0.2em] uppercase mb-12">
              Luxury Cake Atelier
            </p>
          </motion.div>

          {/* Progress bar container */}
          <div className="w-64 md:w-80">
            <div className="h-[2px] bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full luxury-shimmer"
                style={{
                  width: `${Math.min(progress, 100)}%`,
                }}
                transition={{ duration: 0.1 }}
              />
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-gold/60 text-xs tracking-[0.15em] mt-4 uppercase"
            >
              Preparing your experience
            </motion.p>
          </div>

          {/* Decorative elements */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute w-96 h-96 border border-gold/20 rounded-full"
          />
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.05 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="absolute w-[500px] h-[500px] border border-gold/10 rounded-full"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

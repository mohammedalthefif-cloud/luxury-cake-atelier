'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles, Leaf, MapPin, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from '@/components/ui/drawer'
import type { Cake } from '@/lib/cake-data'

interface CakeDrawerProps {
  cake: Cake | null
  open: boolean
  onClose: () => void
}

export function CakeDrawer({ cake, open, onClose }: CakeDrawerProps) {
  if (!cake) return null

  return (
    <Drawer open={open} onOpenChange={(isOpen) => !isOpen && onClose()} direction="right">
      <DrawerContent className="h-full w-full sm:max-w-lg bg-[#0a0a0a] border-l border-gold/20">
        <div className="h-full overflow-y-auto">
          {/* Header with close button */}
          <div className="sticky top-0 z-10 flex items-center justify-between p-4 bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-gold/10">
            <span className="text-gold/60 text-xs tracking-[0.3em] uppercase">
              {cake.collection}
            </span>
            <DrawerClose asChild>
              <button
                className="p-2 text-muted-foreground hover:text-gold transition-colors"
                aria-label="Close drawer"
              >
                <X size={24} />
              </button>
            </DrawerClose>
          </div>

          {/* Content */}
          <div className="p-6 space-y-8">
            {/* Image placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-square bg-marble-light rounded-sm overflow-hidden"
            >
              {/* [!! REPLACE_WITH_PRODUCTION_CAKE_IMAGE !!] */}
              <div className="w-full h-full bg-gradient-to-br from-marble-dark via-marble-light to-marble-dark flex items-center justify-center">
                <div className="text-center">
                  <Sparkles className="w-16 h-16 text-gold/40 mx-auto mb-4" />
                  <p className="text-gold/40 text-sm tracking-[0.2em] uppercase">
                    {cake.name}
                  </p>
                </div>
              </div>
              
              {/* Corner frame */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-2 left-2 w-6 h-6 border-t border-l border-gold/40" />
                <div className="absolute top-2 right-2 w-6 h-6 border-t border-r border-gold/40" />
                <div className="absolute bottom-2 left-2 w-6 h-6 border-b border-l border-gold/40" />
                <div className="absolute bottom-2 right-2 w-6 h-6 border-b border-r border-gold/40" />
              </div>
            </motion.div>

            {/* Title and price */}
            <DrawerHeader className="p-0 space-y-2">
              <DrawerTitle className="font-serif text-3xl md:text-4xl tracking-wide text-foreground">
                {cake.name}
              </DrawerTitle>
              <p className="text-gold text-2xl font-serif">{cake.price}</p>
            </DrawerHeader>

            {/* Artistic description */}
            <DrawerDescription className="text-muted-foreground text-base leading-relaxed font-[var(--font-cormorant)]">
              {cake.description}
            </DrawerDescription>

            {/* Divider */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

            {/* Luxury sourcing section */}
            <div className="space-y-4">
              <h3 className="text-gold text-xs tracking-[0.3em] uppercase flex items-center gap-2">
                <Leaf className="w-4 h-4" />
                Luxury Ingredients
              </h3>
              <ul className="space-y-3">
                {cake.ingredients.map((ingredient, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold mt-2 flex-shrink-0" />
                    <div>
                      <p className="text-foreground text-sm">{ingredient.name}</p>
                      <p className="text-muted-foreground text-xs flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3" />
                        {ingredient.origin}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Serving info */}
            <div className="flex items-center gap-4 text-muted-foreground text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gold/60" />
                <span>Serves {cake.serves}</span>
              </div>
              <span className="text-gold/30">|</span>
              <span>{cake.preparationTime}</span>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

            {/* Reserve button */}
            <div className="space-y-4">
              <Button
                className="w-full bg-gold text-[#050505] hover:bg-gold-light rounded-none py-6 text-sm tracking-[0.2em] uppercase font-medium transition-all duration-500"
              >
                <Sparkles className="w-4 h-4 mr-3" />
                Reserve this Piece
              </Button>
              
              <p className="text-center text-muted-foreground text-xs">
                48-hour advance reservation required
              </p>
            </div>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  )
}

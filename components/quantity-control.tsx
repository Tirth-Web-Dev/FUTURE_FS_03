"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Minus, Plus } from "lucide-react"

interface QuantityControlProps {
  quantity: number
  onIncrease: () => void
  onDecrease: () => void
}

export function QuantityControl({ quantity, onIncrease, onDecrease }: QuantityControlProps) {
  return (
    <div className="flex items-center gap-1 bg-secondary rounded-xl p-1">
      <motion.button
        onClick={onDecrease}
        className="w-8 h-8 rounded-lg bg-background flex items-center justify-center text-foreground hover:bg-muted transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
        transition={{ duration: 0.15 }}
      >
        <Minus className="w-4 h-4" />
      </motion.button>

      <div className="w-10 h-8 flex items-center justify-center relative overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={quantity}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{
              duration: 0.2,
              ease: [0.32, 0, 0.24, 1],
            }}
            className="text-sm font-bold text-foreground absolute"
          >
            {quantity}
          </motion.span>
        </AnimatePresence>
      </div>

      <motion.button
        onClick={onIncrease}
        className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
        transition={{ duration: 0.15 }}
      >
        <Plus className="w-4 h-4" />
      </motion.button>
    </div>
  )
}

"use client"

import { motion, AnimatePresence } from "framer-motion"
import { ShoppingBag } from "lucide-react"
import { useBag } from "@/lib/bag-context"
import { useEffect, useState } from "react"

export function BagIcon() {
  const { totalItems, setIsOpen, isOpen } = useBag()
  const [isAnimating, setIsAnimating] = useState(false)
  const [prevCount, setPrevCount] = useState(totalItems)

  // Trigger subtle animation when count changes
  useEffect(() => {
    if (totalItems !== prevCount && totalItems > prevCount) {
      setIsAnimating(true)
      const timer = setTimeout(() => setIsAnimating(false), 400)
      setPrevCount(totalItems)
      return () => clearTimeout(timer)
    }
    setPrevCount(totalItems)
  }, [totalItems, prevCount])

  return (
    <motion.button
      id="bag-icon-target"
      className="relative p-2 sm:p-3 rounded-full hover:bg-secondary transition-colors"
      onClick={() => setIsOpen(!isOpen)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={isAnimating ? { scale: [1, 1.15, 1] } : {}}
      transition={{ duration: 0.4, ease: [0.32, 0, 0.24, 1] }}
    >
      <motion.div
        animate={isAnimating ? { rotate: [0, -10, 10, 0] } : {}}
        transition={{ duration: 0.4, ease: [0.32, 0, 0.24, 1] }}
      >
        <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-foreground" />
      </motion.div>

      <AnimatePresence mode="wait">
        {totalItems > 0 && (
          <motion.span
            key={totalItems}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 500,
              damping: 25,
              mass: 0.5,
            }}
            className="absolute -top-1 -right-1 min-w-5 h-5 px-1.5 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center"
          >
            {totalItems}
          </motion.span>
        )}
      </AnimatePresence>

      {/* Subtle glow effect when item is added */}
      <AnimatePresence>
        {isAnimating && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0.6 }}
            animate={{ scale: 1.8, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute inset-0 rounded-full bg-primary/20 pointer-events-none"
          />
        )}
      </AnimatePresence>
    </motion.button>
  )
}

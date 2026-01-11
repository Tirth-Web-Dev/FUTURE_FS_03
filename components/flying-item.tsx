"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useBag } from "@/lib/bag-context"
import { useEffect, useState } from "react"

export function FlyingItem() {
  const { flyingItem, setFlyingItem } = useBag()
  const [targetPosition, setTargetPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (flyingItem) {
      // Get bag icon position
      const bagIcon = document.getElementById("bag-icon-target")
      if (bagIcon) {
        const rect = bagIcon.getBoundingClientRect()
        setTargetPosition({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        })
      }

      // Clear flying item after animation
      const timer = setTimeout(() => setFlyingItem(null), 600)
      return () => clearTimeout(timer)
    }
  }, [flyingItem, setFlyingItem])

  return (
    <AnimatePresence>
      {flyingItem && (
        <motion.div
          className="fixed z-[100] pointer-events-none"
          initial={{
            x: flyingItem.startPosition.x - 20,
            y: flyingItem.startPosition.y - 20,
            scale: 1,
            opacity: 1,
          }}
          animate={{
            x: targetPosition.x - 20,
            y: targetPosition.y - 20,
            scale: 0.3,
            opacity: 0,
          }}
          transition={{
            duration: 0.5,
            ease: [0.32, 0, 0.24, 1],
          }}
        >
          <div className="w-10 h-10 rounded-xl bg-primary shadow-lg shadow-primary/30 flex items-center justify-center">
            <motion.img
              src={flyingItem.restaurant.image}
              alt=""
              className="w-8 h-8 rounded-lg object-cover"
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 0.5, ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

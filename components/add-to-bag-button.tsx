"use client"

import type React from "react"

import { motion, AnimatePresence } from "framer-motion"
import { Plus, Check } from "lucide-react"
import { useBag } from "@/lib/bag-context"
import type { Restaurant } from "@/lib/data"
import { useState, useCallback } from "react"

interface AddToBagButtonProps {
  restaurant: Restaurant
  price?: number
}

export function AddToBagButton({ restaurant, price = 299 }: AddToBagButtonProps) {
  const { addItem, setFlyingItem, items } = useBag()
  const [justAdded, setJustAdded] = useState(false)

  const existingItem = items.find((item) => item.id === restaurant.id)
  const quantity = existingItem?.quantity || 0

  const handleAdd = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation()

      // Get button position for flying animation
      const rect = e.currentTarget.getBoundingClientRect()
      const startPosition = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      }

      // Trigger flying animation
      setFlyingItem({ restaurant, startPosition })

      // Add to bag
      addItem(restaurant, price)

      // Show checkmark briefly
      setJustAdded(true)
      setTimeout(() => setJustAdded(false), 1200)
    },
    [addItem, restaurant, price, setFlyingItem],
  )

  return (
    <motion.button
      onClick={handleAdd}
      className="relative flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary font-medium text-sm transition-colors"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2, ease: [0.32, 0, 0.24, 1] }}
    >
      <AnimatePresence mode="wait">
        {justAdded ? (
          <motion.div
            key="check"
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 45 }}
            transition={{ duration: 0.25, ease: [0.32, 0, 0.24, 1] }}
            className="flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" />
            <span>Added</span>
          </motion.div>
        ) : (
          <motion.div
            key="add"
            initial={{ scale: 0, rotate: 45 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: -45 }}
            transition={{ duration: 0.25, ease: [0.32, 0, 0.24, 1] }}
            className="flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>{quantity > 0 ? `Add (${quantity})` : "Add"}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  )
}

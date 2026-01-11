"use client"

import { motion } from "framer-motion"
import { X } from "lucide-react"
import { useBag, type BagItem as BagItemType } from "@/lib/bag-context"
import { QuantityControl } from "@/components/quantity-control"

interface BagItemProps {
  item: BagItemType
  index: number
}

export function BagItem({ item, index }: BagItemProps) {
  const { updateQuantity, removeItem } = useBag()

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{
        opacity: 0,
        x: -40,
        height: 0,
        marginBottom: 0,
        transition: { duration: 0.3, ease: [0.32, 0, 0.24, 1] },
      }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        ease: [0.32, 0, 0.24, 1],
        layout: { duration: 0.3, ease: [0.32, 0, 0.24, 1] },
      }}
      className="flex gap-4 p-4 bg-card rounded-2xl border border-border/50"
    >
      {/* Image */}
      <motion.div
        className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        <img
          src={item.restaurant.image || "/placeholder.svg"}
          alt={item.restaurant.name}
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h4 className="font-semibold text-foreground truncate">{item.restaurant.name}</h4>
            <p className="text-sm text-muted-foreground truncate">{item.restaurant.cuisine.split(",")[0]}</p>
          </div>

          <motion.button
            onClick={() => removeItem(item.id)}
            className="p-1.5 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <X className="w-4 h-4" />
          </motion.button>
        </div>

        <div className="flex items-center justify-between mt-3">
          <motion.p
            className="font-bold text-foreground"
            key={item.quantity}
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            ₹{(item.price * item.quantity).toLocaleString()}
          </motion.p>

          <QuantityControl
            quantity={item.quantity}
            onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
            onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
          />
        </div>
      </div>
    </motion.div>
  )
}

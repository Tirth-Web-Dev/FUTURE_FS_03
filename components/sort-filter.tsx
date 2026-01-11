"use client"

import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, SlidersHorizontal } from "lucide-react"
import { useState } from "react"

const sortOptions = [
  { id: "rating", label: "Top Rated" },
  { id: "deliveryTime", label: "Fastest Delivery" },
  { id: "priceAsc", label: "Price: Low to High" },
  { id: "priceDesc", label: "Price: High to Low" },
]

interface SortFilterProps {
  selected: string
  onSelect: (sort: string) => void
}

export function SortFilter({ selected, onSelect }: SortFilterProps) {
  const [isOpen, setIsOpen] = useState(false)
  const selectedOption = sortOptions.find((o) => o.id === selected)

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.32, 0, 0.24, 1], delay: 0.1 }}
    >
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-card border border-border hover:border-primary/20 transition-colors duration-300"
        whileHover={{ y: -2, transition: { duration: 0.3, ease: [0.32, 0, 0.24, 1] } }}
        whileTap={{ y: 0 }}
      >
        <SlidersHorizontal className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium text-foreground">{selectedOption?.label}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.4, ease: [0.32, 0, 0.24, 1] }}>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              className="absolute right-0 mt-3 w-56 rounded-2xl bg-card border border-border shadow-xl shadow-foreground/5 z-50 overflow-hidden"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.32, 0, 0.24, 1] }}
            >
              <div className="p-1.5">
                {sortOptions.map((option, index) => (
                  <motion.button
                    key={option.id}
                    onClick={() => {
                      onSelect(option.id)
                      setIsOpen(false)
                    }}
                    className={`
                      w-full px-4 py-3 text-left text-sm font-medium transition-colors duration-200 rounded-xl
                      ${selected === option.id ? "bg-primary/10 text-primary" : "text-foreground hover:bg-secondary"}
                    `}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.04, duration: 0.3 }}
                  >
                    {option.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

"use client"

import { motion } from "framer-motion"

const categories = [
  { id: "All", icon: "🍽️", label: "All" },
  { id: "Pizza", icon: "🍕", label: "Pizza" },
  { id: "Biryani", icon: "🍚", label: "Biryani" },
  { id: "Burger", icon: "🍔", label: "Burgers" },
  { id: "Chinese", icon: "🥡", label: "Chinese" },
  { id: "Indian", icon: "🍛", label: "Indian" },
  { id: "Desserts", icon: "🍰", label: "Desserts" },
  { id: "Healthy", icon: "🥗", label: "Healthy" },
]

interface CategoryFilterProps {
  selected: string
  onSelect: (category: string) => void
}

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <motion.div
      className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.32, 0, 0.24, 1] }}
    >
      {categories.map((category, index) => {
        const isSelected = selected === category.id
        return (
          <motion.button
            key={category.id}
            onClick={() => onSelect(category.id)}
            className={`
              relative flex items-center gap-2 px-5 py-3 rounded-full whitespace-nowrap
              text-sm font-medium transition-colors duration-300 shrink-0
              ${
                isSelected
                  ? "text-primary-foreground"
                  : "bg-card text-foreground border border-border hover:border-primary/20"
              }
            `}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.04, duration: 0.6, ease: [0.32, 0, 0.24, 1] }}
            whileHover={{ y: -2, transition: { duration: 0.3, ease: [0.32, 0, 0.24, 1] } }}
            whileTap={{ y: 0 }}
          >
            {isSelected && (
              <motion.div
                className="absolute inset-0 rounded-full bg-primary shadow-lg shadow-primary/20"
                layoutId="categoryPill"
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 35,
                  mass: 1,
                }}
              />
            )}
            <span className="relative text-base">{category.icon}</span>
            <span className="relative">{category.label}</span>
          </motion.button>
        )
      })}
    </motion.div>
  )
}

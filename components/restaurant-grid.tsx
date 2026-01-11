"use client"

import { motion } from "framer-motion"
import { RestaurantCard } from "./restaurant-card"
import type { Restaurant } from "@/lib/data"

interface RestaurantGridProps {
  restaurants: Restaurant[]
  onSelect: (restaurant: Restaurant) => void
}

export function RestaurantGrid({ restaurants, onSelect }: RestaurantGridProps) {
  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      {restaurants.map((restaurant, index) => (
        <RestaurantCard
          key={restaurant.id}
          restaurant={restaurant}
          index={index}
          onClick={() => onSelect(restaurant)}
        />
      ))}
    </motion.div>
  )
}

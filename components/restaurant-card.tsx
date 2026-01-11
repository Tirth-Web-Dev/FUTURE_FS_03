"use client"

import { motion } from "framer-motion"
import { Star, Clock, Percent } from "lucide-react"
import type { Restaurant } from "@/lib/data"
import { AddToBagButton } from "@/components/add-to-bag-button"

interface RestaurantCardProps {
  restaurant: Restaurant
  index: number
  onClick: () => void
}

export function RestaurantCard({ restaurant, index, onClick }: RestaurantCardProps) {
  return (
    <motion.article
      layoutId={`restaurant-${restaurant.id}`}
      className="group cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.7,
        delay: index * 0.06,
        ease: [0.32, 0, 0.24, 1],
      }}
      whileHover={{ y: -6, transition: { duration: 0.4, ease: [0.32, 0, 0.24, 1] } }}
    >
      <motion.div
        className="relative bg-card rounded-3xl overflow-hidden border border-border/50 shadow-sm"
        whileHover={{
          boxShadow: "0 20px 40px -12px rgba(0,0,0,0.08)",
          transition: { duration: 0.4, ease: [0.32, 0, 0.24, 1] },
        }}
      >
        <div className="relative aspect-[4/3] overflow-hidden" onClick={onClick}>
          <motion.img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.6, ease: [0.32, 0, 0.24, 1] }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" />

          {restaurant.discount && (
            <motion.div
              className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-bold"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 + 0.4, duration: 0.5, ease: [0.32, 0, 0.24, 1] }}
            >
              <Percent className="w-3 h-3" />
              {restaurant.discount}% OFF
            </motion.div>
          )}

          <div className="absolute bottom-4 left-4 right-4">
            <motion.h3
              className="text-xl font-bold text-white mb-1 line-clamp-1"
              layoutId={`restaurant-name-${restaurant.id}`}
            >
              {restaurant.name}
            </motion.h3>
            <p className="text-white/80 text-sm">{restaurant.cuisine}</p>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-accent/10">
                  <Star className="w-4 h-4 text-accent fill-accent" />
                  <span className="text-sm font-bold text-foreground">{restaurant.rating}</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{restaurant.deliveryTime} min</span>
              </div>
            </div>
            <AddToBagButton restaurant={restaurant} price={Math.floor(200 + Math.random() * 300)} />
          </div>
        </div>
      </motion.div>
    </motion.article>
  )
}

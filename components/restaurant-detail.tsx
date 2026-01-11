"use client"

import { motion } from "framer-motion"
import { X, Star, Clock, MapPin, Phone, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Restaurant } from "@/lib/data"

interface RestaurantDetailProps {
  restaurant: Restaurant
  onClose: () => void
}

const menuItems = [
  {
    name: "Signature Special",
    price: 349,
    description: "Chef's recommendation with premium ingredients",
    popular: true,
  },
  { name: "Classic Combo", price: 249, description: "Our bestselling combination meal" },
  { name: "Spicy Delight", price: 299, description: "For those who love extra heat" },
  { name: "Healthy Bowl", price: 279, description: "Nutritious and delicious" },
]

// Preserve visual context, smooth back transition
export function RestaurantDetail({ restaurant, onClose }: RestaurantDetailProps) {
  return (
    <>
      <motion.div
        className="fixed inset-0 bg-foreground/40 backdrop-blur-md z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.32, 0, 0.24, 1] }}
        onClick={onClose}
      />

      <motion.div
        layoutId={`restaurant-${restaurant.id}`}
        className="fixed inset-4 sm:inset-8 md:inset-12 lg:inset-16 xl:inset-24 bg-card rounded-3xl z-50 overflow-hidden"
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 30,
          mass: 1,
        }}
        style={{
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.15)",
        }}
      >
        <div className="h-full flex flex-col lg:flex-row overflow-hidden">
          <div className="relative lg:w-1/2 h-48 sm:h-64 lg:h-full shrink-0">
            <motion.img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent lg:bg-gradient-to-r" />

            <motion.button
              onClick={onClose}
              className="absolute top-4 right-4 lg:top-6 lg:right-6 p-3 rounded-full bg-card/95 backdrop-blur-sm text-foreground"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.4, ease: [0.32, 0, 0.24, 1] }}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.95 }}
            >
              <X className="w-5 h-5" />
            </motion.button>

            <div className="absolute bottom-4 left-4 right-4 lg:bottom-8 lg:left-8 lg:right-8 lg:hidden">
              <motion.h2
                layoutId={`restaurant-name-${restaurant.id}`}
                className="text-2xl sm:text-3xl font-bold text-white mb-2"
              >
                {restaurant.name}
              </motion.h2>
              <p className="text-white/80">{restaurant.cuisine}</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 lg:p-10">
            <div className="max-w-xl mx-auto lg:max-w-none">
              <div className="hidden lg:block mb-8">
                <motion.h2
                  layoutId={`restaurant-name-${restaurant.id}`}
                  className="text-3xl xl:text-4xl font-bold text-foreground mb-2"
                >
                  {restaurant.name}
                </motion.h2>
                <p className="text-lg text-muted-foreground">{restaurant.cuisine}</p>
              </div>

              <motion.div
                className="flex flex-wrap items-center gap-3 mb-8"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.6, ease: [0.32, 0, 0.24, 1] }}
              >
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-accent/10">
                  <Star className="w-5 h-5 text-accent fill-accent" />
                  <span className="font-bold text-foreground">{restaurant.rating}</span>
                  <span className="text-sm text-muted-foreground">(2.3k+ reviews)</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-secondary">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground">{restaurant.deliveryTime} min</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-secondary">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground">2.4 km</span>
                </div>
              </motion.div>

              <motion.div
                className="mb-8"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6, ease: [0.32, 0, 0.24, 1] }}
              >
                <h3 className="text-lg font-bold text-foreground mb-4">Popular Items</h3>
                <div className="space-y-3">
                  {menuItems.map((item, index) => (
                    <motion.div
                      key={item.name}
                      className="flex items-center justify-between p-4 rounded-2xl bg-secondary/50 hover:bg-secondary transition-colors duration-300 cursor-pointer group"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.06, duration: 0.5, ease: [0.32, 0, 0.24, 1] }}
                      whileHover={{ x: 4, transition: { duration: 0.3, ease: [0.32, 0, 0.24, 1] } }}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-foreground">{item.name}</h4>
                          {item.popular && (
                            <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-primary/10 text-primary">
                              Bestseller
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-foreground">₹{item.price}</span>
                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                className="flex flex-col sm:flex-row gap-3"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6, ease: [0.32, 0, 0.24, 1] }}
              >
                <motion.div
                  className="flex-1"
                  whileHover={{ y: -2, transition: { duration: 0.3, ease: [0.32, 0, 0.24, 1] } }}
                  whileTap={{ y: 0 }}
                >
                  <Button size="lg" className="w-full rounded-xl py-6 text-base font-semibold">
                    Order Now
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ y: -2, transition: { duration: 0.3, ease: [0.32, 0, 0.24, 1] } }}
                  whileTap={{ y: 0 }}
                >
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto rounded-xl py-6 border-2 bg-transparent"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Call Restaurant
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  )
}

"use client"

import { useState, useEffect } from "react"
import { AnimatePresence } from "framer-motion"
import { Preloader } from "@/components/preloader"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { CategoryFilter } from "@/components/category-filter"
import { SortFilter } from "@/components/sort-filter"
import { RestaurantGrid } from "@/components/restaurant-grid"
import { RestaurantDetail } from "@/components/restaurant-detail"
import { Footer } from "@/components/footer"
import { BagProvider } from "@/lib/bag-context"
import { BagPanel } from "@/components/bag-panel"
import { FlyingItem } from "@/components/flying-item"
import { restaurants, type Restaurant } from "@/lib/data"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [sortBy, setSortBy] = useState("rating")
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  const filteredRestaurants = restaurants
    .filter((r) => selectedCategory === "All" || r.category === selectedCategory)
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating
      if (sortBy === "deliveryTime") return a.deliveryTime - b.deliveryTime
      if (sortBy === "priceAsc") return a.priceRange - b.priceRange
      return b.priceRange - a.priceRange
    })

  return (
    <BagProvider>
      <AnimatePresence mode="wait">{isLoading && <Preloader key="preloader" />}</AnimatePresence>

      <AnimatePresence>
        {!isLoading && (
          <>
            <Navbar />
            <main className="min-h-screen">
              <Hero />
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                  <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />
                  <SortFilter selected={sortBy} onSelect={setSortBy} />
                </div>
                <RestaurantGrid restaurants={filteredRestaurants} onSelect={setSelectedRestaurant} />
              </section>
              <Footer />
            </main>

            <AnimatePresence>
              {selectedRestaurant && (
                <RestaurantDetail restaurant={selectedRestaurant} onClose={() => setSelectedRestaurant(null)} />
              )}
            </AnimatePresence>

            <BagPanel />
            <FlyingItem />
          </>
        )}
      </AnimatePresence>
    </BagProvider>
  )
}

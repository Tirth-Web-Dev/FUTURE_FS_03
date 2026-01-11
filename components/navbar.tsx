"use client"

import { motion } from "framer-motion"
import { Search, MapPin, User, Menu } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { BagIcon } from "@/components/bag-icon"

export function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <motion.header
      className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="flex items-center gap-4 sm:gap-8">
            <motion.a
              href="/"
              className="text-2xl sm:text-3xl font-bold text-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Swiggy
            </motion.a>

            <motion.button
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Bangalore</span>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </motion.button>
          </div>

          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <motion.div className="relative w-full" initial={false} animate={{ width: isSearchOpen ? "100%" : "100%" }}>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search for restaurants, cuisines..."
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-secondary border-none text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                onFocus={() => setIsSearchOpen(true)}
                onBlur={() => setIsSearchOpen(false)}
              />
            </motion.div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <motion.button
              className="md:hidden p-2 rounded-full hover:bg-secondary transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Search className="w-5 h-5 text-foreground" />
            </motion.button>

            <BagIcon />

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="hidden sm:flex rounded-full px-6 font-semibold">
                <User className="w-4 h-4 mr-2" />
                Sign In
              </Button>
            </motion.div>

            <motion.button
              className="sm:hidden p-2 rounded-full hover:bg-secondary transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Menu className="w-5 h-5 text-foreground" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.header>
  )
}

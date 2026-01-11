"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-background">
      {/* Ambient gradient orbs - very subtle */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-primary/[0.03] to-transparent blur-3xl" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-accent/[0.02] to-transparent blur-3xl" />
      </div>

      <div className="relative w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-20 lg:py-0">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center min-h-[80svh]">
          {/* Left content - 7 columns */}
          <div className="lg:col-span-7 space-y-8 lg:space-y-10">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.32, 0, 0.24, 1], delay: 0.2 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground/[0.03] border border-foreground/[0.06] text-sm text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Now in 500+ cities
              </span>
            </motion.div>

            {/* Main headline - large, confident */}
            <div className="space-y-4">
              <motion.h1
                className="text-[clamp(2.5rem,8vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-foreground"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.32, 0, 0.24, 1], delay: 0.3 }}
              >
                <span className="block">Cravings</span>
                <span className="block">delivered in</span>
                <motion.span
                  className="block text-primary"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: [0.32, 0, 0.24, 1], delay: 0.5 }}
                >
                  minutes.
                </motion.span>
              </motion.h1>
            </div>

            {/* Subtext */}
            <motion.p
              className="text-lg sm:text-xl text-muted-foreground max-w-md leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, ease: [0.32, 0, 0.24, 1], delay: 0.7 }}
            >
              From local favorites to top-rated restaurants. Order now and taste the difference.
            </motion.p>

            {/* CTA */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 pt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.32, 0, 0.24, 1], delay: 0.9 }}
            >
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.32, 0, 0.24, 1] }}
              >
                <Button
                  size="lg"
                  className="rounded-full h-14 px-8 text-base font-semibold shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-shadow duration-500"
                >
                  Start Ordering
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.32, 0, 0.24, 1] }}
              >
                <Button
                  variant="ghost"
                  size="lg"
                  className="rounded-full h-14 px-8 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/[0.03]"
                >
                  See how it works
                </Button>
              </motion.div>
            </motion.div>

            {/* Stats row */}
            <motion.div
              className="flex items-center gap-10 pt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, ease: [0.32, 0, 0.24, 1], delay: 1.1 }}
            >
              <div>
                <p className="text-3xl sm:text-4xl font-bold text-foreground">25k+</p>
                <p className="text-sm text-muted-foreground mt-1">Restaurants</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="text-3xl sm:text-4xl font-bold text-foreground">18 min</p>
                <p className="text-sm text-muted-foreground mt-1">Avg. delivery</p>
              </div>
              <div className="w-px h-12 bg-border hidden sm:block" />
              <div className="hidden sm:block">
                <p className="text-3xl sm:text-4xl font-bold text-foreground">4.9</p>
                <p className="text-sm text-muted-foreground mt-1">App rating</p>
              </div>
            </motion.div>
          </div>

          {/* Right visual - 5 columns with creative overlap */}
          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.32, 0, 0.24, 1], delay: 0.4 }}
          >
            <div className="relative z-10 aspect-[4/5] max-w-md mx-auto lg:ml-auto lg:mr-0">
              {/* Decorative frame */}
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-primary/10 via-transparent to-accent/10 blur-xl" />

              {/* Image container with rounded mask */}
              <div className="relative rounded-[2rem] overflow-hidden bg-secondary/30">
                <motion.img
                  src="/delicious-gourmet-food-bowl-overhead-shot-premium-.jpg"
                  alt="Delicious gourmet food"
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.5, ease: [0.32, 0, 0.24, 1] }}
                />

                {/* Subtle overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent" />
              </div>

              {/* Floating card - top left, overlapping */}
              <motion.div
                className="absolute -top-6 -left-6 sm:-left-12 bg-card/90 backdrop-blur-xl rounded-2xl p-4 shadow-2xl shadow-foreground/5 border border-border/50"
                initial={{ opacity: 0, x: -20, y: -20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 1.3, duration: 0.8, ease: [0.32, 0, 0.24, 1] }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    <span className="text-lg">🍜</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">Your order</p>
                    <p className="text-xs text-muted-foreground">Arriving in 12 min</p>
                  </div>
                </div>
                {/* Mini progress bar */}
                <div className="mt-3 h-1 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-primary rounded-full"
                    initial={{ width: "0%" }}
                    animate={{ width: "65%" }}
                    transition={{ delay: 1.8, duration: 1.5, ease: [0.32, 0, 0.24, 1] }}
                  />
                </div>
              </motion.div>

              {/* Floating card - bottom right */}
              <motion.div
                className="absolute -bottom-4 -right-4 sm:-right-8 bg-card/90 backdrop-blur-xl rounded-2xl px-5 py-4 shadow-2xl shadow-foreground/5 border border-border/50"
                initial={{ opacity: 0, x: 20, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 1.5, duration: 0.8, ease: [0.32, 0, 0.24, 1] }}
              >
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-muted border-2 border-card"
                      />
                    ))}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">2.5M+</p>
                    <p className="text-xs text-muted-foreground">Happy customers</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        <span className="text-xs text-muted-foreground/60 tracking-wide uppercase">Scroll</span>
        <motion.div
          className="w-5 h-8 rounded-full border border-border flex items-start justify-center p-1.5"
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        >
          <motion.div
            className="w-1 h-1.5 rounded-full bg-muted-foreground"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: [0.32, 0, 0.24, 1] }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

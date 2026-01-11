"use client"

import { motion } from "framer-motion"

export function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.8, ease: [0.32, 0, 0.24, 1] },
      }}
    >
      {/* Subtle radial gradient backdrop */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-primary/[0.02] via-transparent to-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: [0.32, 0, 0.24, 1] }}
      />

      <div className="relative flex flex-col items-center">
        {/* Wordmark with reveal animation */}
        <div className="overflow-hidden">
          <motion.div
            className="flex items-baseline gap-0.5"
            initial={{ y: 60 }}
            animate={{ y: 0 }}
            transition={{
              duration: 1.2,
              ease: [0.32, 0, 0.24, 1],
              delay: 0.1,
            }}
          >
            <span className="text-5xl sm:text-6xl font-bold tracking-tight text-foreground">swiggy</span>
            <motion.span
              className="w-2.5 h-2.5 rounded-full bg-primary mb-1"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: 0.8,
                duration: 0.5,
                ease: [0.32, 0, 0.24, 1],
              }}
            />
          </motion.div>
        </div>

        {/* Minimal line loader - expands from center */}
        <motion.div
          className="mt-10 relative h-[1px] bg-border/50 overflow-hidden"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 120, opacity: 1 }}
          transition={{
            delay: 0.5,
            duration: 0.8,
            ease: [0.32, 0, 0.24, 1],
          }}
        >
          <motion.div
            className="absolute inset-y-0 left-0 bg-foreground"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{
              delay: 0.9,
              duration: 1.4,
              ease: [0.32, 0, 0.24, 1],
            }}
          />
        </motion.div>

        {/* Subtle tagline */}
        <motion.p
          className="mt-6 text-sm text-muted-foreground/60 tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1, ease: [0.32, 0, 0.24, 1] }}
        >
          Good food, delivered
        </motion.p>
      </div>
    </motion.div>
  )
}

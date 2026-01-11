"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, ShoppingBag, ArrowRight } from "lucide-react"
import { useBag } from "@/lib/bag-context"
import { BagItem } from "@/components/bag-item"
import { Button } from "@/components/ui/button"

export function BagPanel() {
  const { isOpen, setIsOpen, items, totalItems, totalPrice, clearBag } = useBag()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.32, 0, 0.24, 1] }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              damping: 30,
              stiffness: 300,
              mass: 0.8,
            }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-background border-l border-border shadow-2xl flex flex-col"
          >
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4, ease: [0.32, 0, 0.24, 1] }}
              className="flex items-center justify-between p-6 border-b border-border"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-foreground">Your Bag</h2>
                  <p className="text-sm text-muted-foreground">
                    {totalItems} {totalItems === 1 ? "item" : "items"}
                  </p>
                </div>
              </div>

              <motion.button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl hover:bg-secondary transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <X className="w-5 h-5 text-foreground" />
              </motion.button>
            </motion.div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              <AnimatePresence mode="popLayout">
                {items.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, ease: [0.32, 0, 0.24, 1] }}
                    className="flex flex-col items-center justify-center h-full p-8 text-center"
                  >
                    <motion.div
                      className="w-24 h-24 rounded-3xl bg-secondary flex items-center justify-center mb-6"
                      animate={{
                        y: [0, -8, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                    >
                      <ShoppingBag className="w-10 h-10 text-muted-foreground" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Your bag is empty</h3>
                    <p className="text-muted-foreground mb-6 max-w-xs">
                      Browse our delicious restaurants and add your favorite dishes to get started.
                    </p>
                    <Button onClick={() => setIsOpen(false)} className="rounded-xl px-6">
                      Browse Restaurants
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="items"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-4 space-y-3"
                  >
                    <AnimatePresence mode="popLayout">
                      {items.map((item, index) => (
                        <BagItem key={item.id} item={item} index={index} />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <AnimatePresence>
              {items.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.3, ease: [0.32, 0, 0.24, 1] }}
                  className="p-6 border-t border-border bg-card/50 backdrop-blur-sm"
                >
                  {/* Subtotal */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="text-foreground">₹{totalPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Delivery</span>
                      <span className="text-accent font-medium">Free</span>
                    </div>
                    <div className="h-px bg-border my-2" />
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground">Total</span>
                      <motion.span
                        key={totalPrice}
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        className="text-xl font-bold text-foreground"
                      >
                        ₹{totalPrice.toLocaleString()}
                      </motion.span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <Button variant="outline" onClick={clearBag} className="rounded-xl bg-transparent">
                      Clear
                    </Button>
                    <motion.div className="flex-1" whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
                      <Button className="w-full rounded-xl font-semibold h-12 text-base">
                        Checkout
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

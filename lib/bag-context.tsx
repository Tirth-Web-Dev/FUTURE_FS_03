"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import type { Restaurant } from "@/lib/data"

export interface BagItem {
  id: string
  restaurant: Restaurant
  quantity: number
  price: number
}

interface BagContextType {
  items: BagItem[]
  addItem: (restaurant: Restaurant, price?: number) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearBag: () => void
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  totalItems: number
  totalPrice: number
  // For flying animation
  flyingItem: { restaurant: Restaurant; startPosition: { x: number; y: number } } | null
  setFlyingItem: (item: { restaurant: Restaurant; startPosition: { x: number; y: number } } | null) => void
}

const BagContext = createContext<BagContextType | undefined>(undefined)

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [flyingItem, setFlyingItem] = useState<{
    restaurant: Restaurant
    startPosition: { x: number; y: number }
  } | null>(null)

  const addItem = useCallback((restaurant: Restaurant, price = 299) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === restaurant.id)
      if (existing) {
        return prev.map((item) => (item.id === restaurant.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prev, { id: restaurant.id, restaurant, quantity: 1, price }]
    })
  }, [])

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== id))
    } else {
      setItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)))
    }
  }, [])

  const clearBag = useCallback(() => {
    setItems([])
  }, [])

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <BagContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearBag,
        isOpen,
        setIsOpen,
        totalItems,
        totalPrice,
        flyingItem,
        setFlyingItem,
      }}
    >
      {children}
    </BagContext.Provider>
  )
}

export function useBag() {
  const context = useContext(BagContext)
  if (context === undefined) {
    throw new Error("useBag must be used within a BagProvider")
  }
  return context
}

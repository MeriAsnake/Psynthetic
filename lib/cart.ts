import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Dataset } from './datasets'

interface CartItem {
  dataset: Dataset
  quantity: number
}

interface CartStore {
  items: CartItem[]
  userId: string | null
  addItem: (dataset: Dataset) => void
  removeItem: (datasetId: number) => void
  clearCart: () => void
  setUser: (userId: string | null) => void
  getTotalPrice: () => number
  getTotalItems: () => number
  isInCart: (datasetId: number) => boolean
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      userId: null,
      
      setUser: (userId) => {
        const currentUserId = get().userId
        if (currentUserId !== userId) {
          // Clear cart when user changes (login/logout)
          set({ items: [], userId })
        }
      },
      
      addItem: (dataset) => {
        const items = get().items
        const existingItem = items.find(item => item.dataset.id === dataset.id)
        
        if (!existingItem) {
          set({ items: [...items, { dataset, quantity: 1 }] })
        }
      },
      
      removeItem: (datasetId) => {
        set({ items: get().items.filter(item => item.dataset.id !== datasetId) })
      },
      
      clearCart: () => set({ items: [] }),
      
      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + item.dataset.priceValue, 0)
      },
      
      getTotalItems: () => get().items.length,
      
      isInCart: (datasetId) => {
        return get().items.some(item => item.dataset.id === datasetId)
      }
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ 
        items: state.userId ? state.items : [], // Only persist if user is logged in
        userId: state.userId 
      })
    }
  )
)
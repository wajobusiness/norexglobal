import { writeFileSync, mkdirSync } from 'fs';

// Create store directories
mkdirSync('/Users/walex/norexglobal/src/app/(store)/shop', { recursive: true });
mkdirSync('/Users/walex/norexglobal/src/app/(store)/cart', { recursive: true });
mkdirSync('/Users/walex/norexglobal/src/app/(store)/checkout', { recursive: true });
mkdirSync('/Users/walex/norexglobal/src/app/(auth)/login', { recursive: true });
mkdirSync('/Users/walex/norexglobal/src/app/(auth)/register', { recursive: true });
mkdirSync('/Users/walex/norexglobal/src/store', { recursive: true });

// Store layout
writeFileSync('/Users/walex/norexglobal/src/app/(store)/layout.tsx', `import Navbar from '@/components/corporate/Navbar'
import Footer from '@/components/corporate/Footer'

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="main-content" role="main">{children}</main>
      <Footer />
    </>
  )
}
`);

// Cart store (Zustand)
writeFileSync('/Users/walex/norexglobal/src/store/cart.ts', `import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
  productId: string
  name: string
  price: number
  image: string
  quantity: number
  stock: number
  slug: string
}

interface CartStore {
  items: CartItem[]
  couponCode: string | null
  discount: number
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  applyCoupon: (code: string, discount: number) => void
  removeCoupon: () => void
  getTotal: () => number
  getSubtotal: () => number
  getItemCount: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,
      discount: 0,

      addItem: (item) => {
        set((state) => {
          const existing = state.items.find((i) => i.productId === item.productId)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === item.productId
                  ? { ...i, quantity: Math.min(i.quantity + 1, i.stock) }
                  : i
              ),
            }
          }
          return { items: [...state.items, { ...item, quantity: 1 }] }
        })
      },

      removeItem: (productId) => {
        set((state) => ({ items: state.items.filter((i) => i.productId !== productId) }))
      },

      updateQuantity: (productId, quantity) => {
        if (quantity < 1) {
          get().removeItem(productId)
          return
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId ? { ...i, quantity: Math.min(quantity, i.stock) } : i
          ),
        }))
      },

      clearCart: () => set({ items: [], couponCode: null, discount: 0 }),

      applyCoupon: (code, discount) => set({ couponCode: code, discount }),

      removeCoupon: () => set({ couponCode: null, discount: 0 }),

      getSubtotal: () => {
        return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)
      },

      getTotal: () => {
        const subtotal = get().getSubtotal()
        const discount = get().discount
        return Math.max(0, subtotal - discount)
      },

      getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0)
      },
    }),
    { name: 'norex-cart' }
  )
)
`);

console.log('Store layout + cart store done');

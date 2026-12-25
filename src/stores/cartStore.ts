import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { CatalogProduct } from '@/lib/catalog/types';

export interface CartLine {
  handle: string;
  title: string;
  price: number;
  imageUrl: string | null;
  type: string;
  quantity: number;
}

export const FREE_SHIPPING_THRESHOLD = 200; // same value in supabase/functions/create-order

export const SHIPPING_METHODS = [
  { id: 'courier', labelPl: 'Kurier', price: 15 },
  { id: 'locker', labelPl: 'Paczkomat', price: 12 },
  { id: 'pickup', labelPl: 'Odbiór osobisty', price: 0 },
] as const;

export type ShippingMethodId = (typeof SHIPPING_METHODS)[number]['id'];

interface CartStore {
  items: CartLine[];
  shippingMethod: ShippingMethodId;
  addItem: (product: CatalogProduct, quantity?: number) => void;
  updateQuantity: (handle: string, quantity: number) => void;
  removeItem: (handle: string) => void;
  clearCart: () => void;
  setShippingMethod: (method: ShippingMethodId) => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
  getShippingCost: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      shippingMethod: 'courier',

      addItem: (product, quantity = 1) => {
        const existing = get().items.find((i) => i.handle === product.handle);
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.handle === product.handle ? { ...i, quantity: i.quantity + quantity } : i,
            ),
          });
          return;
        }
        set({
          items: [
            ...get().items,
            {
              handle: product.handle,
              title: product.title_pl,
              price: Number(product.price_pln),
              imageUrl: product.image_url,
              type: product.type,
              quantity,
            },
          ],
        });
      },

      updateQuantity: (handle, quantity) => {
        if (quantity <= 0) {
          get().removeItem(handle);
          return;
        }
        set({
          items: get().items.map((i) => (i.handle === handle ? { ...i, quantity } : i)),
        });
      },

      removeItem: (handle) => set({ items: get().items.filter((i) => i.handle !== handle) }),

      clearCart: () => set({ items: [] }),

      setShippingMethod: (shippingMethod) => set({ shippingMethod }),

      getTotalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      getSubtotal: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),

      getShippingCost: () => {
        const subtotal = get().getSubtotal();
        const method = SHIPPING_METHODS.find((m) => m.id === get().shippingMethod);
        if (!method || method.id === 'pickup') return 0;
        if (subtotal === 0) return 0;
        return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : method.price;
      },

      getTotalPrice: () => get().getSubtotal() + get().getShippingCost(),
    }),
    {
      name: 'loomi-cart',
      version: 2,
      // Carts saved before the photos moved still point at the old Shopify addresses.
      migrate: (saved) => {
        const state = saved as Pick<CartStore, 'items' | 'shippingMethod'>;
        return {
          ...state,
          items: (state.items ?? []).map((i) =>
            i.imageUrl?.includes('cdn.shopify.com') ? { ...i, imageUrl: `/catalog/${i.handle}.jpg` } : i,
          ),
        } as CartStore;
      },
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items, shippingMethod: state.shippingMethod }),
    },
  ),
);

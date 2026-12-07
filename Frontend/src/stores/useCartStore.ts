import { create } from 'zustand';
import type { MerchantQueueItem, Package, Product } from '@/schemas';

interface CartState {
  activeProduct: Product | null;
  selectedPackage: Package | null;
  merchantQueue: MerchantQueueItem[];
  openProductCheckout: (product: Product) => void;
  selectPackage: (pkg: Package) => void;
  clearCheckout: () => void;
  addToMerchantQueue: (item: Omit<MerchantQueueItem, 'id'>) => void;
  removeFromMerchantQueue: (id: string) => void;
  clearMerchantQueue: () => void;
}

export const useCartStore = create<CartState>()((set) => ({
  activeProduct: null,
  selectedPackage: null,
  merchantQueue: [],

  openProductCheckout: (product) =>
    set({
      activeProduct: product,
      selectedPackage: product?.packages?.[0] || null,
    }),

  selectPackage: (pkg) => set({ selectedPackage: pkg }),

  clearCheckout: () => set({ activeProduct: null, selectedPackage: null }),

  addToMerchantQueue: (item) =>
    set((state) => ({
      merchantQueue: [
        ...state.merchantQueue,
        {
          ...item,
          id: `mq_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        },
      ],
    })),

  removeFromMerchantQueue: (id) =>
    set((state) => ({
      merchantQueue: state.merchantQueue.filter((item) => item.id !== id),
    })),

  clearMerchantQueue: () => set({ merchantQueue: [] }),
}));

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Order, OrderStatus, SavedPlayerId, UserProfile } from '@/schemas';

interface MerchantStats {
  spendSar: number;
  profitSar: number;
  count: number;
}

interface AddSavedIdPayload {
  game: string;
  playerId: string;
  label?: string;
}

interface OrderState {
  orders: Order[];
  orderStatuses: Record<string, OrderStatus>;
  savedPlayerIds: SavedPlayerId[];
  profile: UserProfile;
  merchantStats: MerchantStats;
  lastReceipt: Order | null;
  addOrder: (order: Order) => void;
  addOrdersBatch: (newOrders: Order[], spendSar: number, profitSar: number) => void;
  setLastReceipt: (order: Order | null) => void;
  updateOrderStatus: (orderNum: string, status: OrderStatus) => void;
  addSavedId: (payload: AddSavedIdPayload) => void;
  removeSavedId: (id: string) => void;
  updateProfile: (profile: UserProfile) => void;
  findOrderByQuery: (query: string) => Order | null;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      orderStatuses: {},
      savedPlayerIds: [],
      profile: {
        name: 'عميل رصيد',
        phone: '',
        email: '',
        currency: 'SAR',
      },
      merchantStats: {
        spendSar: 0,
        profitSar: 0,
        count: 0,
      },
      lastReceipt: null,

      addOrder: (order) =>
        set((state) => ({
          orders: [order, ...state.orders],
          lastReceipt: order,
        })),

      addOrdersBatch: (newOrders, spendSar, profitSar) =>
        set((state) => ({
          orders: [...newOrders, ...state.orders],
          merchantStats: {
            count: state.merchantStats.count + newOrders.length,
            spendSar: Number((state.merchantStats.spendSar + spendSar).toFixed(2)),
            profitSar: Number((state.merchantStats.profitSar + profitSar).toFixed(2)),
          },
        })),

      setLastReceipt: (order) => set({ lastReceipt: order }),

      updateOrderStatus: (orderNum, status) =>
        set((state) => ({
          orderStatuses: { ...state.orderStatuses, [orderNum]: status },
        })),

      addSavedId: ({ game, playerId, label }) =>
        set((state) => ({
          savedPlayerIds: [
            { id: `id_${Date.now()}`, game, playerId, label: label || '' },
            ...state.savedPlayerIds,
          ],
        })),

      removeSavedId: (id) =>
        set((state) => ({
          savedPlayerIds: state.savedPlayerIds.filter((item) => item.id !== id),
        })),

      updateProfile: (profile) => set({ profile }),

      findOrderByQuery: (query) => {
        const q = String(query || '').trim();
        if (!q) return null;
        const normalizedNum = (q.startsWith('#') ? q : `#${q}`).toLowerCase();
        return (
          get().orders.find(
            (o) =>
              (o.orderNum || '').toLowerCase() === normalizedNum ||
              (o.playerId || '').toLowerCase().includes(q.toLowerCase())
          ) || null
        );
      },
    }),
    {
      name: 'raseed-orders-storage',
    }
  )
);

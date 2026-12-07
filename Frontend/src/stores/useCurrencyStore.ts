import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEFAULT_RATES } from '@/data/exchange-rates';
import { DEFAULT_PAY_ACCOUNTS } from '@/data/payment-methods';
import type { DisplayCurrency, ExchangeRates } from '@/schemas';

interface UpdateStoreSettingsPayload {
  storeName?: string;
  whatsapp?: string;
  rateSar?: number;
  rateUsdYer?: number;
  merchantDiscount?: number;
  newPin?: string;
}

interface CurrencyState {
  currency: DisplayCurrency;
  rates: ExchangeRates;
  storeName: string;
  whatsapp: string;
  rateSar: number;
  rateUsdYer: number;
  merchantDiscount: number;
  adminPin: string;
  paymentAccounts: Record<string, string>;
  setCurrency: (currency: DisplayCurrency) => void;
  updateStoreSettings: (payload: UpdateStoreSettingsPayload) => void;
  updatePaymentAccounts: (accounts: Record<string, string>) => void;
}

export const useCurrencyStore = create<CurrencyState>()(
  persist(
    (set) => ({
      currency: 'SAR',
      rates: { ...DEFAULT_RATES },
      storeName: 'رصيد | RASEED',
      whatsapp: '967774060647',
      rateSar: 3.75,
      rateUsdYer: 530,
      merchantDiscount: 8,
      adminPin: '1234',
      paymentAccounts: { ...DEFAULT_PAY_ACCOUNTS },

      setCurrency: (currency) => set({ currency }),

      updateStoreSettings: ({
        storeName,
        whatsapp,
        rateSar,
        rateUsdYer,
        merchantDiscount,
        newPin,
      }) =>
        set((state) => {
          const validSar = Number(rateSar) > 0 ? Number(rateSar) : state.rateSar;
          const validYer = Number(rateUsdYer) > 0 ? Number(rateUsdYer) : state.rateUsdYer;
          const validDiscount =
            merchantDiscount !== undefined
              ? Math.max(0, Math.min(40, Number(merchantDiscount) || 0))
              : state.merchantDiscount;

          return {
            storeName: storeName?.trim() || state.storeName,
            whatsapp: whatsapp?.trim() || state.whatsapp,
            rateSar: validSar,
            rateUsdYer: validYer,
            merchantDiscount: validDiscount,
            adminPin: newPin && newPin.trim().length >= 4 ? newPin.trim() : state.adminPin,
            rates: {
              SAR: 1,
              USD: 1 / validSar,
              YER: validYer / validSar,
            },
          };
        }),

      updatePaymentAccounts: (accounts) =>
        set((state) => ({
          paymentAccounts: { ...state.paymentAccounts, ...accounts },
        })),
    }),
    {
      name: 'raseed-currency-storage',
    }
  )
);

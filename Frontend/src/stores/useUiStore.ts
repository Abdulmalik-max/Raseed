import { create } from 'zustand';
import type { CountryId } from '@/schemas';

export type ActiveModal = 'topup' | 'wallet' | 'orders' | 'admin' | 'receipt' | null;

interface ToastState {
  visible: boolean;
  message: string;
}

interface UiState {
  activeModal: ActiveModal;
  depositInitialCountry: CountryId;
  mobileDrawerOpen: boolean;
  toast: ToastState;
  searchQuery: string;
  setSearchQuery: (searchQuery: string) => void;
  openModal: (modalName: Exclude<ActiveModal, null>) => void;
  openDepositModal: (countryId?: CountryId) => void;
  closeModal: () => void;
  setMobileDrawerOpen: (open: boolean) => void;
  showToast: (message: string) => void;
  hideToast: () => void;
}

let toastTimeoutId: ReturnType<typeof setTimeout> | null = null;

export const useUiStore = create<UiState>()((set) => ({
  activeModal: null,
  depositInitialCountry: 'ye',
  mobileDrawerOpen: false,
  toast: { visible: false, message: '' },
  searchQuery: '',

  setSearchQuery: (searchQuery) => set({ searchQuery }),
  openModal: (modalName) => set({ activeModal: modalName, mobileDrawerOpen: false }),
  openDepositModal: (countryId = 'ye') =>
    set({ activeModal: 'wallet', depositInitialCountry: countryId, mobileDrawerOpen: false }),
  closeModal: () => set({ activeModal: null }),

  setMobileDrawerOpen: (open) => set({ mobileDrawerOpen: open }),

  showToast: (message) => {
    if (toastTimeoutId) clearTimeout(toastTimeoutId);
    set({ toast: { visible: true, message } });
    toastTimeoutId = setTimeout(() => {
      set({ toast: { visible: false, message: '' } });
    }, 2800);
  },

  hideToast: () => set({ toast: { visible: false, message: '' } }),
}));

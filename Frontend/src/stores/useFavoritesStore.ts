import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FavoritesState {
  favorites: string[];
  toggleFavorite: (productName: string) => boolean;
  isFavorite: (productName: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],

      toggleFavorite: (productName) => {
        const current = get().favorites;
        const exists = current.includes(productName);
        const next = exists
          ? current.filter((n) => n !== productName)
          : [productName, ...current].slice(0, 8);
        set({ favorites: next });
        return !exists;
      },

      isFavorite: (productName) => get().favorites.includes(productName),
    }),
    {
      name: 'raseed-favorites-storage',
    }
  )
);

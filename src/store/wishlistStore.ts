import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistStore {
  wishlist: Set<string>;
  addToWishlist: (hotelId: string) => void;
  removeFromWishlist: (hotelId: string) => void;
  isInWishlist: (hotelId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      wishlist: new Set<string>(),

      addToWishlist: (hotelId) =>
        set((state) => ({
          wishlist: new Set(state.wishlist).add(hotelId),
        })),

      removeFromWishlist: (hotelId) =>
        set((state) => {
          const newWishlist = new Set(state.wishlist);
          newWishlist.delete(hotelId);
          return { wishlist: newWishlist };
        }),

      isInWishlist: (hotelId) => get().wishlist.has(hotelId),

      clearWishlist: () => set({ wishlist: new Set() }),
    }),
    {
      name: 'wishlist-storage',
      serialize: (state) => JSON.stringify({ wishlist: Array.from(state.wishlist) }),
      deserialize: (str) => {
        const parsed = JSON.parse(str);
        return { wishlist: new Set(parsed.wishlist || []) };
      },
    }
  )
);

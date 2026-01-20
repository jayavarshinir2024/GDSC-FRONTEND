import { create } from 'zustand';
import { SearchParams, SearchFilters, SortOption } from '@/types';
import { addDays, format } from 'date-fns';

interface SearchStore {
  searchParams: SearchParams;
  filters: SearchFilters;
  sortBy: SortOption;
  setSearchParams: (params: Partial<SearchParams>) => void;
  setFilters: (filters: Partial<SearchFilters>) => void;
  setSortBy: (sort: SortOption) => void;
  resetFilters: () => void;
}

const defaultFilters: SearchFilters = {
  priceRange: [0, 20000],
  rating: [],
  propertyTypes: [],
  amenities: [],
};

const today = new Date();
const tomorrow = addDays(today, 1);

export const useSearchStore = create<SearchStore>((set) => ({
  searchParams: {
    city: '',
    checkIn: format(today, 'yyyy-MM-dd'),
    checkOut: format(tomorrow, 'yyyy-MM-dd'),
    adults: 2,
    children: 0,
    rooms: 1,
  },
  filters: defaultFilters,
  sortBy: 'recommended',

  setSearchParams: (params) =>
    set((state) => ({
      searchParams: { ...state.searchParams, ...params },
    })),

  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),

  setSortBy: (sortBy) => set({ sortBy }),

  resetFilters: () => set({ filters: defaultFilters }),
}));

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaFilter, FaStar, FaHeart, FaCheckCircle } from 'react-icons/fa';
import SearchForm from '../components/SearchForm';
import HotelCard from '../components/HotelCard';
import { getHotelsForCity } from '../data/hotels';
import { pushRecentSearch, readFavorites, writeFavorites } from '../lib/storage';
import { useSearchStore } from '../store/searchStore';
import type { SearchParams } from '../types';

// Skeleton loader component
function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg animate-pulse">
      <div className="h-56 bg-gray-200" />
      <div className="p-5 space-y-3">
        <div className="h-6 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
        <div className="flex gap-2">
          <div className="h-6 bg-gray-200 rounded-full w-16" />
          <div className="h-6 bg-gray-200 rounded-full w-16" />
          <div className="h-6 bg-gray-200 rounded-full w-16" />
        </div>
        <div className="h-8 bg-gray-200 rounded w-1/3" />
      </div>
    </div>
  );
}

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  
  const initial = useMemo(() => {
    const city = params.get('city') || '';
    const checkIn = params.get('checkIn') || '';
    const checkOut = params.get('checkOut') || '';
    const guests = Number(params.get('guests') || 2);
    const rooms = Number(params.get('rooms') || 1);
    return { city, checkIn, checkOut, guests, rooms };
  }, [params]);

  const [form, setForm] = useState<SearchParams>(initial);
  const [sortBy, setSortBy] = useState('recommended');
  const [minRating, setMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [amenityFilter, setAmenityFilter] = useState<Set<string>>(new Set());
  const [favorites, setFavorites] = useState<Set<string>>(() => readFavorites());
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(true);

  // Update form when URL params change
  useEffect(() => {
    setForm(initial);
    setIsLoading(true);
    // Simulate loading delay
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [initial]);

  const query = {
    city: params.get('city') || '',
    checkIn: params.get('checkIn') || '',
    checkOut: params.get('checkOut') || '',
    guests: params.get('guests') || '2'
  };

  useEffect(() => {
    if (!query.city?.trim()) return;
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(t);
  }, [query.city, query.checkIn, query.checkOut, query.guests]);

  const cityHotels = useMemo(() => getHotelsForCity(query.city), [query.city]);

  const allAmenities = useMemo(() => {
    const set = new Set<string>();
    for (const h of cityHotels) {
      for (const a of h.amenities || []) set.add(a);
    }
    return Array.from(set).slice(0, 8);
  }, [cityHotels]);

  const results = useMemo(() => {
    let list = cityHotels;

    if (minRating > 0) {
      list = list.filter((h) => h.rating >= minRating);
    }
    if (maxPrice > 0) {
      list = list.filter((h) => h.pricePerNight <= maxPrice);
    }
    if (amenityFilter.size > 0) {
      list = list.filter((h) => {
        const a = new Set(h.amenities || []);
        for (const req of amenityFilter) {
          if (!a.has(req)) return false;
        }
        return true;
      });
    }

    if (onlyFavorites) {
      list = list.filter((h) => favorites.has(h.id));
    }

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.pricePerNight - b.pricePerNight);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.pricePerNight - a.pricePerNight);
    if (sortBy === 'rating-desc') sorted.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'favorites') sorted.sort((a, b) => Number(favorites.has(b.id)) - Number(favorites.has(a.id)));
    return sorted;
  }, [amenityFilter, cityHotels, favorites, maxPrice, minRating, onlyFavorites, sortBy]);

  const hasExactCity = useMemo(() => {
    const q = (query.city || '').trim().toLowerCase();
    return q ? cityHotels.some((h) => (h.city || '').toLowerCase().includes(q)) : true;
  }, [cityHotels, query.city]);

  const clearFilters = () => {
    setSortBy('recommended');
    setMinRating(0);
    setMaxPrice(0);
    setOnlyFavorites(false);
    setAmenityFilter(new Set());
  };

  const activeFiltersCount = 
    (minRating > 0 ? 1 : 0) + 
    (maxPrice > 0 ? 1 : 0) + 
    (onlyFavorites ? 1 : 0) + 
    amenityFilter.size;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Search results</h2>
          <p className="text-gray-600">
            {query.city?.trim() ? (
              hasExactCity ? (
                <>Showing stays in <strong className="text-primary-600">{query.city.trim()}</strong> • {results.length} found</>
              ) : (
                <>No direct matches for <strong className="text-primary-600">{query.city.trim()}</strong> — showing curated picks • {results.length} found</>
              )
            ) : (
              <>Pick a city to get started.</>
            )}
          </p>
        </motion.div>

        {/* Search Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-8"
        >
          <SearchForm
            compact
            value={form}
            onChange={setForm}
            onSubmit={() => {
              const next = new URLSearchParams({
                city: form.city.trim(),
                checkIn: form.checkIn,
                checkOut: form.checkOut,
                guests: String(form.guests)
              });
              pushRecentSearch(form);
              setParams(next);
            }}
          />
        </motion.div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Sidebar Filters */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`lg:col-span-3 mb-8 lg:mb-0 ${showFilters ? 'block' : 'hidden lg:block'}`}
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <FaFilter className="text-primary-600" />
                  Filters
                </h3>
                {activeFiltersCount > 0 && (
                  <span className="px-2 py-1 bg-primary-100 text-primary-700 text-sm font-semibold rounded-full">
                    {activeFiltersCount}
                  </span>
                )}
              </div>

              <div className="space-y-6">
                {/* Min Rating */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <FaStar className="text-accent-500" />
                    Min rating
                  </label>
                  <select
                    className="w-full px-4 py-2 bg-gray-50 border-2 border-gray-200 rounded-xl
                      focus:border-primary-500 focus:ring-4 focus:ring-primary-100 focus:outline-none
                      transition-all duration-200"
                    value={minRating}
                    onChange={(e) => setMinRating(Number(e.target.value))}
                  >
                    <option value={0}>Any</option>
                    <option value={4.0}>4.0+</option>
                    <option value={4.2}>4.2+</option>
                    <option value={4.4}>4.4+</option>
                    <option value={4.6}>4.6+</option>
                  </select>
                </div>

                {/* Max Price */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max price/night
                  </label>
                  <select
                    className="w-full px-4 py-2 bg-gray-50 border-2 border-gray-200 rounded-xl
                      focus:border-primary-500 focus:ring-4 focus:ring-primary-100 focus:outline-none
                      transition-all duration-200"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                  >
                    <option value={0}>No limit</option>
                    <option value={4500}>₹4,500</option>
                    <option value={5500}>₹5,500</option>
                    <option value={6500}>₹6,500</option>
                    <option value={8000}>₹8,000</option>
                  </select>
                </div>

                {/* Only Favorites */}
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={onlyFavorites}
                    onChange={(e) => setOnlyFavorites(e.target.checked)}
                    className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-2 focus:ring-primary-500"
                  />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-primary-600 transition-colors flex items-center gap-2">
                    <FaHeart className="text-red-500" />
                    Only favorites
                  </span>
                </label>

                {/* Amenities */}
                {allAmenities.length > 0 && (
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                      <FaCheckCircle className="text-primary-600" />
                      Amenities
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {allAmenities.map((amenity) => {
                        const active = amenityFilter.has(amenity);
                        return (
                          <motion.button
                            key={amenity}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => {
                              const next = new Set(amenityFilter);
                              if (next.has(amenity)) next.delete(amenity);
                              else next.add(amenity);
                              setAmenityFilter(next);
                            }}
                            className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                              active
                                ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {amenity}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Clear Filters */}
                {activeFiltersCount > 0 && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={clearFilters}
                    className="w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl transition-colors"
                  >
                    Clear all filters
                  </motion.button>
                )}
              </div>
            </div>
          </motion.aside>

          {/* Results Section */}
          <section className="lg:col-span-9">
            {/* Results Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4"
            >
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">Hotels</h3>
                <p className="text-sm text-gray-600">
                  {results.length} stay{results.length === 1 ? '' : 's'} • {query.checkIn} → {query.checkOut} • {query.guests} guests
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden px-4 py-2 bg-white border-2 border-gray-200 rounded-xl flex items-center gap-2 font-medium"
                >
                  <FaFilter />
                  Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
                </button>
                
                <select
                  className="px-4 py-2 bg-white border-2 border-gray-200 rounded-xl
                    focus:border-primary-500 focus:ring-4 focus:ring-primary-100 focus:outline-none
                    transition-all duration-200 font-medium"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="recommended">Recommended</option>
                  <option value="rating-desc">Top rated</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="favorites">Favorites first</option>
                </select>
              </div>
            </motion.div>

            {/* Results Grid */}
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  {Array.from({ length: 6 }).map((_, i) => (
                    <SkeletonCard key={i} />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  {results.map((hotel, idx) => (
                    <motion.div
                      key={hotel.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                    >
                      <HotelCard
                        hotel={hotel}
                        query={query}
                        isFavorite={favorites.has(hotel.id)}
                        onToggleFavorite={(hotelId) => {
                          const next = new Set(favorites);
                          if (next.has(hotelId)) next.delete(hotelId);
                          else next.add(hotelId);
                          setFavorites(next);
                          writeFavorites(next);
                        }}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Empty State */}
            {!isLoading && results.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="text-6xl mb-4">🏨</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No matches found</h3>
                <p className="text-gray-600 mb-6">Try relaxing filters or changing the city.</p>
                {activeFiltersCount > 0 && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={clearFilters}
                    className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl shadow-lg"
                  >
                    Clear all filters
                  </motion.button>
                )}
              </motion.div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

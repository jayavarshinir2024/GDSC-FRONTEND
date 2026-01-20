import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHeart, FaMapMarkerAlt, FaStar, FaArrowRight } from 'react-icons/fa';
import GlareCard from './ui/GlareCard';
import TiltCard from './ui/TiltCard';
import type { Hotel } from '../types';

interface HotelCardProps {
  hotel: Hotel;
  query?: Record<string, string>;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
}

export default function HotelCard({ hotel, query = {}, isFavorite = false, onToggleFavorite }: HotelCardProps) {
  const url = new URLSearchParams(query);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Link to={`/hotel/${hotel.id}?${url.toString()}`} className="block group">
      <TiltCard intensity={8}>
        <GlareCard>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="relative bg-dark-900 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-primary-900/20 border border-primary-900/30"
          >
            {/* Image with zoom effect */}
            <div className="relative h-64 overflow-hidden bg-gradient-to-br from-dark-800 to-dark-900">
              <motion.img
                src={hotel.images?.[0] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945'}
                alt={hotel.name}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.5 }}
              />
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-transparent to-transparent" />

              {/* Favorite button */}
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.preventDefault();
                  onToggleFavorite?.(hotel.id);
                }}
                className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md transition-all duration-300 z-10 ${
                  isFavorite
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/50'
                    : 'bg-dark-900/90 text-dark-300 hover:bg-dark-800 hover:text-primary-400 shadow-lg'
                }`}
              >
                <motion.div
                  animate={isFavorite ? { scale: [1, 1.3, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <FaHeart className="text-xl" />
                </motion.div>
              </motion.button>

              {/* Featured Badge */}
              {hotel.featured && (
                <motion.div
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  className="absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white text-sm font-black rounded-full shadow-lg flex items-center gap-2"
                >
                  <FaStar />
                  FEATURED
                </motion.div>
              )}

              {/* Discount Badge */}
              {hotel.discount && hotel.discount > 0 && (
                <div className="absolute bottom-4 left-4 px-4 py-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white text-sm font-black rounded-full shadow-lg">
                  {hotel.discount}% OFF
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Title and Rating */}
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-black text-white group-hover:text-primary-400 transition-all line-clamp-1 flex-1">
                  {hotel.name}
                </h3>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="flex items-center gap-1 px-3 py-1.5 bg-primary-600 rounded-xl ml-2 shrink-0 shadow-lg"
                >
                  <FaStar className="text-white text-sm" />
                  <span className="text-sm font-black text-white">{hotel.rating.toFixed(1)}</span>
                </motion.div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 text-dark-300 mb-4 group-hover:text-primary-400 transition-colors">
                <FaMapMarkerAlt className="text-lg" />
                <span className="font-medium">{hotel.city}, {hotel.country || 'India'}</span>
              </div>

              {/* Amenities */}
              <div className="flex flex-wrap gap-2 mb-5">
                {hotel.amenities?.slice(0, 3).map((amenity, index) => (
                  <motion.span
                    key={index}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-3 py-1.5 text-xs font-bold bg-dark-800 text-dark-300 rounded-full border border-primary-900/30"
                  >
                    {amenity}
                  </motion.span>
                ))}
              </div>

              {/* Price and CTA */}
              <div className="flex items-end justify-between pt-5 border-t-2 border-primary-900/30">
                <div>
                  <div className="text-3xl font-black text-primary-400">
                    {formatPrice(hotel.pricePerNight)}
                  </div>
                  <div className="text-sm text-dark-400 font-medium">per night</div>
                </div>
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-bold rounded-xl shadow-lg hover:shadow-primary-600/30 transition-shadow"
                >
                  <span>View</span>
                  <FaArrowRight />
                </motion.div>
              </div>
            </div>

            {/* Hover shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
              style={{ transform: 'translateX(-100%)' }}
              animate={{
                x: ['0%', '100%']
              }}
              transition={{
                duration: 1.5,
                repeat: 0,
                ease: 'easeInOut'
              }}
            />
          </motion.div>
        </GlareCard>
      </TiltCard>
    </Link>
  );
}

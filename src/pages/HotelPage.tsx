import { useState, useMemo } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaStar, FaMapMarkerAlt, FaWifi, FaParking, FaSwimmingPool, FaDumbbell, FaUtensils, FaCheckCircle } from 'react-icons/fa';
import { format } from 'date-fns';
import { getHotelsForCity } from '../data/hotels';
import GlareCard from '../components/ui/GlareCard';
import TiltCard from '../components/ui/TiltCard';
import ShimmerButton from '../components/ui/ShimmerButton';

export default function HotelPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);

  const hotel = useMemo(() => {
    const city = searchParams.get('city') || '';
    const hotels = getHotelsForCity(city);
    return hotels.find((h: any) => h.id === id);
  }, [id, searchParams]);

  if (!hotel) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <h1 className="text-4xl font-black text-gray-900 mb-4">Hotel Not Found</h1>
          <ShimmerButton
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl"
          >
            Go Home
          </ShimmerButton>
        </motion.div>
      </div>
    );
  }

  const amenityIcons: Record<string, any> = {
    'Free WiFi': FaWifi,
    'Parking': FaParking,
    'Pool': FaSwimmingPool,
    'Gym': FaDumbbell,
    'Restaurant': FaUtensils,
  };

  const checkIn = searchParams.get('checkIn') || format(new Date(), 'yyyy-MM-dd');
  const checkOut = searchParams.get('checkOut') || format(new Date(), 'yyyy-MM-dd');
  const guests = searchParams.get('guests') || '2';

  const handleBook = () => {
    const params = new URLSearchParams({
      hotelId: hotel.id,
      hotelName: hotel.name,
      checkIn,
      checkOut,
      guests,
      price: String(hotel.pricePerNight),
    });
    navigate(`/confirmation?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
        >
          ← Back to Search
        </motion.button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <GlareCard>
                <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
                  <div className="relative h-96 bg-gray-200">
                    <img
                      src={hotel.images?.[selectedImage] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945'}
                      alt={hotel.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {hotel.images && hotel.images.length > 1 && (
                    <div className="p-4 grid grid-cols-4 gap-2">
                      {hotel.images.slice(0, 4).map((img: string, idx: number) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedImage(idx)}
                          className={`relative h-20 rounded-lg overflow-hidden border-2 transition-all ${
                            selectedImage === idx ? 'border-blue-600 scale-105' : 'border-gray-200 hover:border-blue-400'
                          }`}
                        >
                          <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </GlareCard>
            </motion.div>

            {/* Hotel Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <TiltCard>
                <div className="bg-white rounded-2xl p-8 shadow-xl">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h1 className="text-4xl font-black text-gray-900 mb-2">{hotel.name}</h1>
                      <div className="flex items-center gap-2 text-gray-600">
                        <FaMapMarkerAlt className="text-blue-600" />
                        <span className="font-medium">{hotel.city}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full">
                      <FaStar className="text-yellow-500" />
                      <span className="font-bold text-gray-900">{hotel.rating}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 leading-relaxed mb-6">
                    {hotel.description || 'Experience luxury and comfort in this beautiful hotel located in the heart of the city. Enjoy modern amenities, excellent service, and memorable stays.'}
                  </p>

                  {/* Amenities */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Amenities</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {hotel.amenities?.map((amenity: string) => {
                        const Icon = amenityIcons[amenity] || FaCheckCircle;
                        return (
                          <motion.div
                            key={amenity}
                            whileHover={{ scale: 1.05 }}
                            className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl"
                          >
                            <Icon className="text-blue-600 text-xl" />
                            <span className="font-medium text-gray-700">{amenity}</span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-24"
            >
              <GlareCard>
                <div className="bg-white rounded-2xl p-6 shadow-2xl border border-gray-100">
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-4xl font-black text-gray-900">
                        ₹{hotel.pricePerNight?.toLocaleString()}
                      </span>
                      <span className="text-gray-600 font-medium">/night</span>
                    </div>
                    {hotel.discount && hotel.discount > 0 && (
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold">
                        <FaCheckCircle />
                        {hotel.discount}% OFF
                      </div>
                    )}
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
                      <div className="text-sm font-medium text-gray-600 mb-1">Check-in</div>
                      <div className="font-bold text-gray-900">{checkIn}</div>
                    </div>
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
                      <div className="text-sm font-medium text-gray-600 mb-1">Check-out</div>
                      <div className="font-bold text-gray-900">{checkOut}</div>
                    </div>
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
                      <div className="text-sm font-medium text-gray-600 mb-1">Guests</div>
                      <div className="font-bold text-gray-900">{guests}</div>
                    </div>
                  </div>

                  <ShimmerButton
                    onClick={handleBook}
                    className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg rounded-xl hover:shadow-2xl transition-all"
                  >
                    Book Now
                  </ShimmerButton>

                  <div className="mt-4 text-center text-sm text-gray-500">
                    <FaCheckCircle className="inline mr-1 text-green-500" />
                    Free cancellation within 24 hours
                  </div>
                </div>
              </GlareCard>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaCalendarAlt, FaUsers, FaHotel } from 'react-icons/fa';
import GlareCard from '../components/ui/GlareCard';
import TiltCard from '../components/ui/TiltCard';
import ShimmerButton from '../components/ui/ShimmerButton';

export default function ConfirmationPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const hotelName = searchParams.get('hotelName');
  const checkIn = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');
  const guests = searchParams.get('guests');
  const price = searchParams.get('price');

  useEffect(() => {
    if (!hotelName) {
      navigate('/');
    }
  }, [hotelName, navigate]);

  if (!hotelName) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <GlareCard>
          <TiltCard>
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl text-center">
              {/* Success Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full mb-6"
              >
                <FaCheckCircle className="text-6xl text-white" />
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl font-black text-gray-900 mb-4"
              >
                Booking Confirmed!
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-gray-600 mb-8"
              >
                Your reservation has been successfully confirmed. We've sent a confirmation email with all the details.
              </motion.p>

              {/* Booking Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="space-y-4 mb-8"
              >
                <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl flex items-center gap-3">
                  <FaHotel className="text-2xl text-blue-600" />
                  <div className="text-left">
                    <div className="text-sm font-medium text-gray-600">Hotel</div>
                    <div className="font-bold text-gray-900">{hotelName}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl flex items-center gap-3">
                    <FaCalendarAlt className="text-2xl text-blue-600" />
                    <div className="text-left">
                      <div className="text-sm font-medium text-gray-600">Check-in</div>
                      <div className="font-bold text-gray-900">{checkIn}</div>
                    </div>
                  </div>

                  <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl flex items-center gap-3">
                    <FaCalendarAlt className="text-2xl text-blue-600" />
                    <div className="text-left">
                      <div className="text-sm font-medium text-gray-600">Check-out</div>
                      <div className="font-bold text-gray-900">{checkOut}</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl flex items-center gap-3">
                  <FaUsers className="text-2xl text-blue-600" />
                  <div className="text-left">
                    <div className="text-sm font-medium text-gray-600">Guests</div>
                    <div className="font-bold text-gray-900">{guests}</div>
                  </div>
                </div>

                {price && (
                  <div className="p-6 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl">
                    <div className="text-white/90 text-sm font-medium mb-1">Total Price</div>
                    <div className="text-3xl font-black text-white">₹{Number(price).toLocaleString()}</div>
                  </div>
                )}
              </motion.div>

              {/* Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="space-y-3"
              >
                <ShimmerButton
                  onClick={() => navigate('/')}
                  className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg rounded-xl hover:shadow-2xl transition-all"
                >
                  Back to Home
                </ShimmerButton>
                <button
                  onClick={() => navigate('/search')}
                  className="w-full px-6 py-4 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-all"
                >
                  Book Another Hotel
                </button>
              </motion.div>
            </div>
          </TiltCard>
        </GlareCard>
      </motion.div>
    </div>
  );
}

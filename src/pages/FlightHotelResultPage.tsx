import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FaPlane, FaHotel, FaStar } from 'react-icons/fa';

interface FlightHotelBundle {
  id: number;
  flight: {
    airline: string;
    flightNumber: string;
    departure: string;
    arrival: string;
    duration: string;
  };
  hotel: {
    name: string;
    rating: number;
    stars: number;
    image: string;
  };
  originalPrice: number;
  bundlePrice: number;
  savings: number;
}

export default function FlightHotelResultPage() {
  const location = useLocation();
  const [bundles, setBundles] = useState<FlightHotelBundle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    
    // Simulate API call
    setTimeout(() => {
      const mockBundles: FlightHotelBundle[] = [
        {
          id: 1,
          flight: {
            airline: 'Air India',
            flightNumber: 'AI 123',
            departure: '08:00 AM',
            arrival: '10:30 AM',
            duration: '2h 30m',
          },
          hotel: {
            name: 'Taj Palace Hotel',
            rating: 4.8,
            stars: 5,
            image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&h=300&fit=crop',
          },
          originalPrice: 15000,
          bundlePrice: 10500,
          savings: 4500,
        },
        {
          id: 2,
          flight: {
            airline: 'IndiGo',
            flightNumber: '6E 456',
            departure: '11:00 AM',
            arrival: '01:45 PM',
            duration: '2h 45m',
          },
          hotel: {
            name: 'Oberoi Grand',
            rating: 4.7,
            stars: 5,
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
          },
          originalPrice: 14000,
          bundlePrice: 9800,
          savings: 4200,
        },
        {
          id: 3,
          flight: {
            airline: 'Vistara',
            flightNumber: 'UK 234',
            departure: '06:00 PM',
            arrival: '08:45 PM',
            duration: '2h 45m',
          },
          hotel: {
            name: 'ITC Maurya',
            rating: 4.6,
            stars: 4,
            image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=300&fit=crop',
          },
          originalPrice: 12000,
          bundlePrice: 8400,
          savings: 3600,
        },
      ];
      
      setBundles(mockBundles);
      setLoading(false);
    }, 800);
  }, [location.search]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Finding best bundle deals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Flight + Hotel Bundles</h1>
          <p className="text-gray-600">Save up to 30% when you book together!</p>
        </div>
        
        <div className="space-y-6">
          {bundles.map((bundle) => (
            <div key={bundle.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              {/* Savings Banner */}
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-2 px-6">
                <p className="font-bold">🎉 Save ₹{bundle.savings.toLocaleString()} with this bundle!</p>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Flight Section */}
                  <div className="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
                    <div className="flex items-center gap-2 mb-4">
                      <FaPlane className="text-blue-600 text-xl" />
                      <h3 className="text-lg font-bold text-blue-900">Flight</h3>
                    </div>
                    <div className="space-y-2">
                      <p className="font-semibold text-lg">{bundle.flight.airline}</p>
                      <p className="text-gray-600 text-sm">{bundle.flight.flightNumber}</p>
                      <div className="flex items-center justify-between mt-3">
                        <div>
                          <p className="text-2xl font-bold">{bundle.flight.departure}</p>
                          <p className="text-sm text-gray-600">Departure</p>
                        </div>
                        <div className="text-center px-4">
                          <p className="text-xs text-gray-500">{bundle.flight.duration}</p>
                          <div className="border-t-2 border-blue-400 w-16 my-1"></div>
                        </div>
                        <div>
                          <p className="text-2xl font-bold">{bundle.flight.arrival}</p>
                          <p className="text-sm text-gray-600">Arrival</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Hotel Section */}
                  <div className="border-2 border-green-200 rounded-lg p-4 bg-green-50">
                    <div className="flex items-center gap-2 mb-4">
                      <FaHotel className="text-green-600 text-xl" />
                      <h3 className="text-lg font-bold text-green-900">Hotel</h3>
                    </div>
                    <div className="flex gap-4">
                      <img
                        src={bundle.hotel.image}
                        alt={bundle.hotel.name}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-lg mb-1">{bundle.hotel.name}</p>
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(bundle.hotel.stars)].map((_, i) => (
                            <FaStar key={i} className="text-yellow-400 text-sm" />
                          ))}
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="font-semibold">{bundle.hotel.rating}</span>
                          <span className="text-gray-500">Excellent</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price Section */}
                <div className="mt-6 pt-6 border-t-2 flex flex-col md:flex-row items-center justify-between">
                  <div className="mb-4 md:mb-0">
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-sm text-gray-500 line-through">₹{bundle.originalPrice.toLocaleString()}</p>
                        <p className="text-4xl font-bold text-orange-600">₹{bundle.bundlePrice.toLocaleString()}</p>
                        <p className="text-xs text-gray-600">Total for 2 guests</p>
                      </div>
                      <div className="bg-orange-100 text-orange-700 px-4 py-2 rounded-lg">
                        <p className="text-sm font-semibold">Save {Math.round((bundle.savings / bundle.originalPrice) * 100)}%</p>
                      </div>
                    </div>
                  </div>
                  <button className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-lg font-semibold rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg">
                    Book Bundle
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FaBus, FaStar, FaUsers, FaSuitcase } from 'react-icons/fa';

interface Transfer {
  id: number;
  name: string;
  type: string;
  vehicle: string;
  capacity: number;
  luggage: number;
  duration: string;
  price: number;
  image: string;
  features: string[];
}

export default function TransferResultPage() {
  const location = useLocation();
  const [transfers, setTransfers] = useState<Transfer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    
    // Simulate API call
    setTimeout(() => {
      const mockTransfers: Transfer[] = [
        {
          id: 1,
          name: 'Economy Sedan',
          type: 'private',
          vehicle: 'Sedan',
          capacity: 3,
          luggage: 2,
          duration: '45 mins',
          price: 1200,
          image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=300&fit=crop',
          features: ['AC', 'Professional driver', 'Flight tracking', 'Free waiting time'],
        },
        {
          id: 2,
          name: 'Premium SUV',
          type: 'private',
          vehicle: 'SUV',
          capacity: 6,
          luggage: 4,
          duration: '45 mins',
          price: 2200,
          image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop',
          features: ['AC', 'Luxury interior', 'Flight tracking', 'Meet & Greet', 'WiFi'],
        },
        {
          id: 3,
          name: 'Shared Shuttle',
          type: 'shared',
          vehicle: 'Mini Bus',
          capacity: 12,
          luggage: 12,
          duration: '1-1.5 hours',
          price: 500,
          image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop',
          features: ['AC', 'Multiple stops', 'Economical', 'Safe & reliable'],
        },
        {
          id: 4,
          name: 'Luxury Van',
          type: 'private',
          vehicle: 'Van',
          capacity: 8,
          luggage: 6,
          duration: '45 mins',
          price: 3500,
          image: 'https://images.unsplash.com/photo-1544620309-4f7e1a2e3b56?w=400&h=300&fit=crop',
          features: ['AC', 'Premium seats', 'Entertainment system', 'Refreshments', 'WiFi'],
        },
      ];
      
      setTransfers(mockTransfers);
      setLoading(false);
    }, 800);
  }, [location.search]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Finding best transfer options...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">Airport Transfer Options</h1>
        
        <div className="space-y-4">
          {transfers.map((transfer) => (
            <div key={transfer.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Vehicle Image */}
                <div className="md:w-1/3">
                  <img
                    src={transfer.image}
                    alt={transfer.name}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="mt-2 flex items-center justify-center gap-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                      {transfer.type}
                    </span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full">
                      {transfer.vehicle}
                    </span>
                  </div>
                </div>

                {/* Transfer Details */}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">{transfer.name}</h3>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <FaUsers className="text-blue-600" />
                      <span>Up to {transfer.capacity} passengers</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <FaSuitcase className="text-blue-600" />
                      <span>{transfer.luggage} luggage</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <FaBus className="text-blue-600" />
                      <span>{transfer.duration} ride</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Includes:</p>
                    <div className="flex flex-wrap gap-2">
                      {transfer.features.map((feature, idx) => (
                        <span key={idx} className="text-sm text-gray-600 bg-gray-50 px-3 py-1 rounded-full">
                          ✓ {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <FaStar className="text-yellow-400" />
                    <span className="font-semibold">4.8</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-600">Highly rated</span>
                  </div>
                </div>

                {/* Price and Book Button */}
                <div className="md:w-1/4 flex flex-col justify-between items-end">
                  <div className="text-right mb-4">
                    <p className="text-sm text-gray-500">Total price</p>
                    <p className="text-4xl font-bold text-blue-600">₹{transfer.price}</p>
                    <p className="text-xs text-gray-500">for {transfer.capacity} passengers</p>
                  </div>
                  <button className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                    Book Transfer
                  </button>
                  <p className="text-xs text-gray-500 mt-2 text-center">Free cancellation up to 24h</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

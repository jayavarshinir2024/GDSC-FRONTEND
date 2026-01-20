import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FaPlane, FaStar, FaClock, FaMapMarkerAlt } from 'react-icons/fa';

interface Flight {
  id: number;
  airline: string;
  flightNumber: string;
  origin: string;
  destination: string;
  departure: string;
  arrival: string;
  duration: string;
  price: number;
  stops: number;
  class: string;
}

export default function FlightsResultPage() {
  const location = useLocation();
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    
    // Simulate API call
    setTimeout(() => {
      const mockFlights: Flight[] = [
        {
          id: 1,
          airline: 'Air India',
          flightNumber: 'AI 123',
          origin: params.get('origin') || 'Delhi',
          destination: params.get('destination') || 'Mumbai',
          departure: '08:00 AM',
          arrival: '10:30 AM',
          duration: '2h 30m',
          price: 4500,
          stops: 0,
          class: params.get('class') || 'economy',
        },
        {
          id: 2,
          airline: 'IndiGo',
          flightNumber: '6E 456',
          origin: params.get('origin') || 'Delhi',
          destination: params.get('destination') || 'Mumbai',
          departure: '11:00 AM',
          arrival: '01:45 PM',
          duration: '2h 45m',
          price: 3800,
          stops: 0,
          class: params.get('class') || 'economy',
        },
        {
          id: 3,
          airline: 'SpiceJet',
          flightNumber: 'SG 789',
          origin: params.get('origin') || 'Delhi',
          destination: params.get('destination') || 'Mumbai',
          departure: '03:30 PM',
          arrival: '06:00 PM',
          duration: '2h 30m',
          price: 3200,
          stops: 0,
          class: params.get('class') || 'economy',
        },
        {
          id: 4,
          airline: 'Vistara',
          flightNumber: 'UK 234',
          origin: params.get('origin') || 'Delhi',
          destination: params.get('destination') || 'Mumbai',
          departure: '06:00 PM',
          arrival: '08:45 PM',
          duration: '2h 45m',
          price: 5200,
          stops: 0,
          class: params.get('class') || 'economy',
        },
      ];
      
      setFlights(mockFlights);
      setLoading(false);
    }, 800);
  }, [location.search]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Searching for best flights...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">Available Flights</h1>
        
        <div className="space-y-4">
          {flights.map((flight) => (
            <div key={flight.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                {/* Airline Info */}
                <div className="mb-4 md:mb-0">
                  <div className="flex items-center gap-3 mb-2">
                    <FaPlane className="text-blue-600 text-xl" />
                    <div>
                      <h3 className="font-bold text-lg">{flight.airline}</h3>
                      <p className="text-sm text-gray-500">{flight.flightNumber}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FaStar className="text-yellow-400" />
                    <span>4.5</span>
                    <span className="text-gray-400">•</span>
                    <span>{flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop(s)`}</span>
                  </div>
                </div>

                {/* Flight Details */}
                <div className="flex-1 md:mx-8">
                  <div className="flex items-center justify-between">
                    <div className="text-center">
                      <p className="text-2xl font-bold">{flight.departure}</p>
                      <p className="text-sm text-gray-600 flex items-center gap-1">
                        <FaMapMarkerAlt className="text-xs" />
                        {flight.origin}
                      </p>
                    </div>
                    
                    <div className="flex-1 mx-4">
                      <div className="border-t-2 border-gray-300 relative">
                        <FaPlane className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600 bg-white px-2" />
                      </div>
                      <p className="text-xs text-gray-500 text-center mt-1 flex items-center justify-center gap-1">
                        <FaClock className="text-xs" />
                        {flight.duration}
                      </p>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-2xl font-bold">{flight.arrival}</p>
                      <p className="text-sm text-gray-600 flex items-center gap-1">
                        <FaMapMarkerAlt className="text-xs" />
                        {flight.destination}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Price and Book Button */}
                <div className="mt-4 md:mt-0 text-right">
                  <div className="mb-3">
                    <p className="text-sm text-gray-500">from</p>
                    <p className="text-3xl font-bold text-blue-600">₹{flight.price.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">per person</p>
                  </div>
                  <button className="w-full md:w-auto px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                    Select Flight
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

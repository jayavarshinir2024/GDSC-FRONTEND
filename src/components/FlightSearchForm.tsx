import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlane, FaExchangeAlt } from 'react-icons/fa';
import { format } from 'date-fns';

export default function FlightSearchForm() {
  const navigate = useNavigate();
  const [tripType, setTripType] = useState<'roundtrip' | 'oneway' | 'multicity'>('roundtrip');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departDate, setDepartDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [cabinClass, setCabinClass] = useState('economy');
  const [showPassengerDropdown, setShowPassengerDropdown] = useState(false);

  useEffect(() => {
    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);
    setDepartDate(format(today, 'yyyy-MM-dd'));
    setReturnDate(format(nextWeek, 'yyyy-MM-dd'));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin || !destination) {
      alert('Please enter both origin and destination');
      return;
    }
    if (new Date(returnDate) < new Date(departDate) && tripType === 'roundtrip') {
      alert('Return date must be after departure date');
      return;
    }

    const params = new URLSearchParams({
      origin,
      destination,
      departDate,
      ...(tripType === 'roundtrip' && { returnDate }),
      passengers: passengers.toString(),
      class: cabinClass,
      tripType,
    });

    navigate(`/flights?${params.toString()}`);
  };

  const swapCities = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Trip Type Selection */}
      <div className="flex gap-4">
        <button
          type="button"
          onClick={() => setTripType('roundtrip')}
          className={`px-4 py-2 rounded-full font-medium transition-all ${
            tripType === 'roundtrip'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Round Trip
        </button>
        <button
          type="button"
          onClick={() => setTripType('oneway')}
          className={`px-4 py-2 rounded-full font-medium transition-all ${
            tripType === 'oneway'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          One Way
        </button>
        <button
          type="button"
          onClick={() => setTripType('multicity')}
          className={`px-4 py-2 rounded-full font-medium transition-all ${
            tripType === 'multicity'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Multi-city
        </button>
      </div>

      {/* Origin and Destination */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative">
        <div className="relative">
          <FaPlane className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Flying from"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            required
          />
        </div>
        
        <button
          type="button"
          onClick={swapCities}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-white border-2 border-blue-500 rounded-full p-2 hover:bg-blue-50 hidden md:block"
        >
          <FaExchangeAlt className="text-blue-600" />
        </button>

        <div className="relative">
          <FaPlane className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 rotate-90" />
          <input
            type="text"
            placeholder="Flying to"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            required
          />
        </div>
      </div>

      {/* Dates, Passengers, Class */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Departure</label>
          <input
            type="date"
            value={departDate}
            onChange={(e) => setDepartDate(e.target.value)}
            min={format(new Date(), 'yyyy-MM-dd')}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            required
          />
        </div>

        {tripType === 'roundtrip' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Return</label>
            <input
              type="date"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              min={departDate}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              required
            />
          </div>
        )}

        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">Passengers</label>
          <button
            type="button"
            onClick={() => setShowPassengerDropdown(!showPassengerDropdown)}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-left"
          >
            {passengers} {passengers === 1 ? 'Passenger' : 'Passengers'}
          </button>
          
          {showPassengerDropdown && (
            <div className="absolute top-full mt-2 bg-white border-2 border-gray-200 rounded-lg shadow-lg p-4 z-20 w-64">
              <div className="flex items-center justify-between mb-4">
                <span className="font-medium">Passengers</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPassengers(Math.max(1, passengers - 1))}
                    className="w-8 h-8 rounded-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-medium">{passengers}</span>
                  <button
                    type="button"
                    onClick={() => setPassengers(Math.min(9, passengers + 1))}
                    className="w-8 h-8 rounded-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                  >
                    +
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPassengerDropdown(false)}
                className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Done
              </button>
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Class</label>
          <select
            value={cabinClass}
            onChange={(e) => setCabinClass(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
          >
            <option value="economy">Economy</option>
            <option value="premium">Premium Economy</option>
            <option value="business">Business</option>
            <option value="first">First Class</option>
          </select>
        </div>
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-lg font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg"
      >
        SEARCH FLIGHTS
      </button>
    </form>
  );
}

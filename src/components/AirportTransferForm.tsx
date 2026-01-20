import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBus, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { format } from 'date-fns';

export default function AirportTransferForm() {
  const navigate = useNavigate();
  const [transferType, setTransferType] = useState<'airport-to-city' | 'city-to-airport'>('airport-to-city');
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [transferDate, setTransferDate] = useState('');
  const [transferTime, setTransferTime] = useState('12:00');
  const [passengers, setPassengers] = useState(1);
  const [luggage, setLuggage] = useState(1);
  const [showPassengerDropdown, setShowPassengerDropdown] = useState(false);

  useEffect(() => {
    const today = new Date();
    setTransferDate(format(today, 'yyyy-MM-dd'));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickup || !dropoff) {
      alert('Please enter both pickup and drop-off locations');
      return;
    }

    const params = new URLSearchParams({
      pickup,
      dropoff,
      date: transferDate,
      time: transferTime,
      passengers: passengers.toString(),
      luggage: luggage.toString(),
      type: transferType,
    });

    navigate(`/transfers?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Transfer Type Selection */}
      <div className="flex gap-4">
        <button
          type="button"
          onClick={() => setTransferType('airport-to-city')}
          className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all ${
            transferType === 'airport-to-city'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <FaBus className="rotate-90" />
          Airport to City
        </button>
        <button
          type="button"
          onClick={() => setTransferType('city-to-airport')}
          className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all ${
            transferType === 'city-to-airport'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <FaBus className="-rotate-90" />
          City to Airport
        </button>
      </div>

      {/* Pickup and Drop-off Locations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Pickup location"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            required
          />
        </div>

        <div className="relative">
          <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" />
          <input
            type="text"
            placeholder="Drop-off location"
            value={dropoff}
            onChange={(e) => setDropoff(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            required
          />
        </div>
      </div>

      {/* Date, Time, and Passengers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Transfer Date</label>
          <input
            type="date"
            value={transferDate}
            onChange={(e) => setTransferDate(e.target.value)}
            min={format(new Date(), 'yyyy-MM-dd')}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Pickup Time</label>
          <div className="relative">
            <FaClock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="time"
              value={transferTime}
              onChange={(e) => setTransferTime(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              required
            />
          </div>
        </div>

        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">Passengers & Luggage</label>
          <button
            type="button"
            onClick={() => setShowPassengerDropdown(!showPassengerDropdown)}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-left"
          >
            {passengers} {passengers === 1 ? 'Passenger' : 'Passengers'}, {luggage} {luggage === 1 ? 'Bag' : 'Bags'}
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
                    onClick={() => setPassengers(Math.min(8, passengers + 1))}
                    className="w-8 h-8 rounded-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-medium">Luggage</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setLuggage(Math.max(0, luggage - 1))}
                    className="w-8 h-8 rounded-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-medium">{luggage}</span>
                  <button
                    type="button"
                    onClick={() => setLuggage(Math.min(10, luggage + 1))}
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
      </div>

      {/* Info Banner */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <p className="text-sm text-green-800">
          <span className="font-semibold">✓ Safe & Reliable: </span>
          Professional drivers, flight tracking, 24/7 customer support
        </p>
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-lg font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg"
      >
        SEARCH TRANSFERS
      </button>
    </form>
  );
}

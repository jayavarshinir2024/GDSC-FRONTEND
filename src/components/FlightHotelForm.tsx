import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlane, FaHotel, FaSearch, FaUsers, FaExchangeAlt } from 'react-icons/fa';
import { format } from 'date-fns';

export default function FlightHotelForm() {
  const navigate = useNavigate();
  const guestDropdownRef = useRef<HTMLDivElement>(null);
  
  // Flight fields
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departDate, setDepartDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  
  // Hotel fields
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  
  // Shared fields
  const [adults, setAdults] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [showGuestDropdown, setShowGuestDropdown] = useState(false);

  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);
    
    setDepartDate(format(today, 'yyyy-MM-dd'));
    setReturnDate(format(nextWeek, 'yyyy-MM-dd'));
    setCheckIn(format(today, 'yyyy-MM-dd'));
    setCheckOut(format(tomorrow, 'yyyy-MM-dd'));
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (guestDropdownRef.current && !guestDropdownRef.current.contains(event.target as Node)) {
        setShowGuestDropdown(false);
      }
    };

    if (showGuestDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showGuestDropdown]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!origin || !destination) {
      alert('Please enter both origin and destination cities');
      return;
    }
    
    if (new Date(returnDate) < new Date(departDate)) {
      alert('Return date must be after departure date');
      return;
    }
    
    if (new Date(checkOut) < new Date(checkIn)) {
      alert('Check-out date must be after check-in date');
      return;
    }

    const params = new URLSearchParams({
      origin,
      destination,
      departDate,
      returnDate,
      checkIn,
      checkOut,
      adults: adults.toString(),
      rooms: rooms.toString(),
    });

    navigate(`/flight-hotel?${params.toString()}`);
  };

  const swapCities = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Bundle Savings Banner */}
      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border-2 border-orange-300 rounded-lg p-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🎉</span>
          <div>
            <p className="font-bold text-orange-800">Save up to 30% when you bundle!</p>
            <p className="text-sm text-orange-700">Book flights + hotels together for the best deals</p>
          </div>
        </div>
      </div>

      {/* Flight Section */}
      <div className="bg-blue-50 rounded-lg p-5 border-2 border-blue-200">
        <div className="flex items-center gap-2 mb-4">
          <FaPlane className="text-blue-600 text-xl" />
          <h3 className="text-lg font-semibold text-blue-900">Flight Details</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative mb-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Flying from"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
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
            <input
              type="text"
              placeholder="Flying to"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
        </div>
      </div>

      {/* Hotel Section */}
      <div className="bg-green-50 rounded-lg p-5 border-2 border-green-200">
        <div className="flex items-center gap-2 mb-4">
          <FaHotel className="text-green-600 text-xl" />
          <h3 className="text-lg font-semibold text-green-900">Hotel Details</h3>
        </div>
        
        <div className="relative mb-4">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Hotel destination (same as flight destination)"
            value={destination}
            readOnly
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-lg bg-gray-50 text-gray-700"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Check-in</label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              min={departDate}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Check-out</label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              min={checkIn}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              required
            />
          </div>
          
          <div className="relative" ref={guestDropdownRef}>
            <label className="block text-sm font-medium text-gray-700 mb-2">Guests & Rooms</label>
            <button
              type="button"
              onClick={() => setShowGuestDropdown(!showGuestDropdown)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-left flex items-center justify-between"
            >
              <span>{adults} {adults === 1 ? 'Adult' : 'Adults'}, {rooms} {rooms === 1 ? 'Room' : 'Rooms'}</span>
              <FaUsers className="text-gray-400" />
            </button>
            
            {showGuestDropdown && (
              <div className="absolute top-full mt-2 bg-white border-2 border-gray-200 rounded-lg shadow-lg p-4 z-20 w-full md:w-64">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-medium">Adults</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      className="w-8 h-8 rounded-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-medium">{adults}</span>
                    <button
                      type="button"
                      onClick={() => setAdults(Math.min(10, adults + 1))}
                      className="w-8 h-8 rounded-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-medium">Rooms</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setRooms(Math.max(1, rooms - 1))}
                      className="w-8 h-8 rounded-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-medium">{rooms}</span>
                    <button
                      type="button"
                      onClick={() => setRooms(Math.min(5, rooms + 1))}
                      className="w-8 h-8 rounded-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuestDropdown(false)}
                  className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="w-full py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-lg font-semibold rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg"
      >
        🎁 SEARCH BUNDLE DEALS
      </button>
    </form>
  );
}

import { useState, useEffect, useRef } from 'react';
import { FaSearch, FaCalendar, FaUsers, FaPlus } from 'react-icons/fa';
import { useNavigate } from 'react-router';
import { format } from 'date-fns';

export default function SearchForm() {
  const navigate = useNavigate();
  const guestDropdownRef = useRef<HTMLDivElement>(null);
  const [stayType, setStayType] = useState<'overnight' | 'dayuse'>('overnight');
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [showGuestDropdown, setShowGuestDropdown] = useState(false);
  const [addFlight, setAddFlight] = useState(false);

  // Set default dates (today and tomorrow)
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    setCheckIn(format(today, 'yyyy-MM-dd'));
    setCheckOut(format(tomorrow, 'yyyy-MM-dd'));
  }, []);

  // Click outside to close guest dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (guestDropdownRef.current && !guestDropdownRef.current.contains(event.target as Node)) {
        setShowGuestDropdown(false);
      }
    }

    if (showGuestDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showGuestDropdown]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate dates
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    
    if (checkOutDate <= checkInDate) {
      alert('Check-out date must be after check-in date');
      return;
    }
    
    if (!destination.trim()) {
      alert('Please enter a destination');
      return;
    }
    
    const params = new URLSearchParams({
      city: destination.trim(),
      checkIn,
      checkOut,
      guests: adults.toString(),
      rooms: rooms.toString(),
    });
    navigate(`/search?${params}`);
  };

  // Validate and adjust check-out date when check-in changes
  const handleCheckInChange = (date: string) => {
    setCheckIn(date);
    const checkInDate = new Date(date);
    const checkOutDate = new Date(checkOut);
    
    if (checkOutDate <= checkInDate) {
      const newCheckOut = new Date(checkInDate);
      newCheckOut.setDate(newCheckOut.getDate() + 1);
      setCheckOut(format(newCheckOut, 'yyyy-MM-dd'));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-xl p-6 space-y-6">
      {/* Overnight / Day Use Toggle */}
      <div className="flex gap-4">
        <button
          type="button"
          onClick={() => setStayType('overnight')}
          className={`px-6 py-2 rounded-full font-medium transition-all ${
            stayType === 'overnight'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Overnight Stays
        </button>
        <button
          type="button"
          onClick={() => setStayType('dayuse')}
          className={`px-6 py-2 rounded-full font-medium transition-all ${
            stayType === 'dayuse'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Day Use Stays
        </button>
      </div>

      {/* Search Input - Destination */}
      <div className="relative">
        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
        <input
          type="text"
          placeholder="Enter a destination or property"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg text-gray-700 text-lg focus:border-blue-500 focus:outline-none"
          required
        />
      </div>

      {/* Dates and Guests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Check-in */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Check-in</label>
          <div className="relative">
            <FaCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="date"
              value={checkIn}
              onChange={(e) => handleCheckInChange(e.target.value)}
              min={format(new Date(), 'yyyy-MM-dd')}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Check-out */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Check-out</label>
          <div className="relative">
            <FaCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              min={checkIn}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Guests and Rooms */}
        <div ref={guestDropdownRef}>
          <label className="block text-sm font-medium text-gray-700 mb-2">Guests & Rooms</label>
          <div className="relative">
            <FaUsers className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
            <button
              type="button"
              onClick={() => setShowGuestDropdown(!showGuestDropdown)}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg text-left focus:border-blue-500 focus:outline-none hover:bg-gray-50"
            >
              {adults} {adults === 1 ? 'adult' : 'adults'} • {rooms} {rooms === 1 ? 'room' : 'rooms'}
            </button>
            
            {showGuestDropdown && (
              <div className="absolute top-full mt-2 left-0 right-0 bg-white border-2 border-gray-200 rounded-lg shadow-xl p-4 z-20">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Adults</span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setAdults(Math.max(1, adults - 1))}
                        className="w-8 h-8 rounded-full border-2 border-blue-500 text-blue-500 hover:bg-blue-50"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-medium">{adults}</span>
                      <button
                        type="button"
                        onClick={() => setAdults(Math.min(10, adults + 1))}
                        className="w-8 h-8 rounded-full border-2 border-blue-500 text-blue-500 hover:bg-blue-50"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Rooms</span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setRooms(Math.max(1, rooms - 1))}
                        className="w-8 h-8 rounded-full border-2 border-blue-500 text-blue-500 hover:bg-blue-50"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-medium">{rooms}</span>
                      <button
                        type="button"
                        onClick={() => setRooms(Math.min(5, rooms + 1))}
                        className="w-8 h-8 rounded-full border-2 border-blue-500 text-blue-500 hover:bg-blue-50"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add a Flight */}
      <button
        type="button"
        onClick={() => setAddFlight(!addFlight)}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
      >
        <FaPlus /> {addFlight ? 'Remove flight' : 'Add a flight'}
      </button>

      {addFlight && (
        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 space-y-3">
          <p className="text-sm font-medium text-blue-900">✈️ Flight Details</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Departure city"
              className="px-4 py-2 border-2 border-blue-300 rounded-lg focus:border-blue-500 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Arrival city"
              className="px-4 py-2 border-2 border-blue-300 rounded-lg focus:border-blue-500 focus:outline-none"
            />
          </div>
          <p className="text-xs text-blue-700">Save up to 20% when you bundle hotel + flight!</p>
        </div>
      )}

      {/* Search Button */}
      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold py-4 rounded-xl transition-colors shadow-lg"
      >
        SEARCH
      </button>
    </form>
  );
}

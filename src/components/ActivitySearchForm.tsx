import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaUmbrellaBeach, FaHiking, FaTicketAlt } from 'react-icons/fa';
import { format } from 'date-fns';

export default function ActivitySearchForm() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState('');
  const [activityDate, setActivityDate] = useState('');
  const [activityType, setActivityType] = useState('all');
  const [participants, setParticipants] = useState(2);
  const [showParticipantDropdown, setShowParticipantDropdown] = useState(false);

  useEffect(() => {
    const today = new Date();
    setActivityDate(format(today, 'yyyy-MM-dd'));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination) {
      alert('Please enter a destination');
      return;
    }

    const params = new URLSearchParams({
      destination,
      date: activityDate,
      type: activityType,
      participants: participants.toString(),
    });

    navigate(`/activities?${params.toString()}`);
  };

  const activityCategories = [
    { value: 'all', label: 'All Activities', icon: FaTicketAlt },
    { value: 'adventure', label: 'Adventure', icon: FaHiking },
    { value: 'water', label: 'Water Sports', icon: FaUmbrellaBeach },
    { value: 'culture', label: 'Cultural Tours', icon: FaTicketAlt },
    { value: 'food', label: 'Food & Dining', icon: FaTicketAlt },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Activity Type Selection */}
      <div className="flex flex-wrap gap-3">
        {activityCategories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.value}
              type="button"
              onClick={() => setActivityType(category.value)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all ${
                activityType === category.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Icon className="text-sm" />
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Destination Search */}
      <div className="relative">
        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
        <input
          type="text"
          placeholder="Where do you want to explore?"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg text-gray-700 text-lg focus:border-blue-500 focus:outline-none"
          required
        />
      </div>

      {/* Date and Participants */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Activity Date</label>
          <input
            type="date"
            value={activityDate}
            onChange={(e) => setActivityDate(e.target.value)}
            min={format(new Date(), 'yyyy-MM-dd')}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            required
          />
        </div>

        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">Participants</label>
          <button
            type="button"
            onClick={() => setShowParticipantDropdown(!showParticipantDropdown)}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-left"
          >
            {participants} {participants === 1 ? 'Person' : 'People'}
          </button>
          
          {showParticipantDropdown && (
            <div className="absolute top-full mt-2 bg-white border-2 border-gray-200 rounded-lg shadow-lg p-4 z-20 w-full">
              <div className="flex items-center justify-between mb-4">
                <span className="font-medium">Participants</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setParticipants(Math.max(1, participants - 1))}
                    className="w-8 h-8 rounded-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-medium">{participants}</span>
                  <button
                    type="button"
                    onClick={() => setParticipants(Math.min(20, participants + 1))}
                    className="w-8 h-8 rounded-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                  >
                    +
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowParticipantDropdown(false)}
                className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Popular Activities Hint */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <span className="font-semibold">💡 Popular: </span>
          City tours, Theme parks, Water parks, Cooking classes, Scuba diving
        </p>
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-lg font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg"
      >
        SEARCH ACTIVITIES
      </button>
    </form>
  );
}

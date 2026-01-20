import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaUmbrellaBeach, FaStar, FaClock, FaUsers, FaMapMarkerAlt,
  FaHiking, FaWater, FaMountain, FaCamera, FaFire, FaHeart, 
  FaCheck, FaFilter, FaTicketAlt
} from 'react-icons/fa';

interface Activity {
  id: number;
  name: string;
  type: string;
  location: string;
  duration: string;
  rating: number;
  reviews: number;
  price: number;
  originalPrice?: number;
  image: string;
  included: string[];
  difficulty?: 'Easy' | 'Moderate' | 'Challenging';
  ageLimit?: string;
  groupSize?: string;
  bestseller?: boolean;
}

export default function ActivitiesResultPage() {
  const location = useLocation();
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('popular');
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const destination = params.get('destination') || 'Goa';
    
    setTimeout(() => {
      const mockActivities: Activity[] = [
        {
          id: 1,
          name: 'Scuba Diving Adventure',
          type: 'water',
          location: destination,
          duration: '3-4 hours',
          rating: 4.9,
          reviews: 1247,
          price: 3500,
          originalPrice: 4500,
          image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop',
          included: ['Professional equipment', 'Certified instructor', 'Underwater photography', 'Safety briefing', 'Refreshments'],
          difficulty: 'Moderate',
          ageLimit: '12+',
          groupSize: '2-8 people',
          bestseller: true
        },
        {
          id: 2,
          name: 'Paragliding Experience',
          type: 'adventure',
          location: destination,
          duration: '1-2 hours',
          rating: 4.8,
          reviews: 892,
          price: 2800,
          originalPrice: 3500,
          image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
          included: ['Safety equipment', 'Expert pilot', 'Insurance', 'Video recording', 'Certificate'],
          difficulty: 'Easy',
          ageLimit: '10+',
          groupSize: '1-2 people',
          bestseller: true
        },
        {
          id: 3,
          name: 'Sunset Boat Cruise',
          type: 'water',
          location: destination,
          duration: '2 hours',
          rating: 4.7,
          reviews: 1543,
          price: 1800,
          image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop',
          included: ['Welcome drink', 'Snacks', 'Music', 'Professional guide', 'Sunset views'],
          difficulty: 'Easy',
          ageLimit: 'All ages',
          groupSize: '10-30 people'
        },
        {
          id: 4,
          name: 'Mountain Trekking Expedition',
          type: 'adventure',
          location: destination,
          duration: '6-8 hours',
          rating: 4.8,
          reviews: 634,
          price: 2200,
          originalPrice: 2800,
          image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop',
          included: ['Trekking gear', 'Guide', 'Packed lunch', 'First aid kit', 'Transport to base'],
          difficulty: 'Challenging',
          ageLimit: '15+',
          groupSize: '5-12 people'
        },
        {
          id: 5,
          name: 'Jet Ski Adventure',
          type: 'water',
          location: destination,
          duration: '30 minutes',
          rating: 4.6,
          reviews: 1089,
          price: 1500,
          image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop',
          included: ['Life jacket', 'Safety briefing', 'Equipment', 'Instructor supervision'],
          difficulty: 'Easy',
          ageLimit: '16+',
          groupSize: '1-2 people'
        },
        {
          id: 6,
          name: 'Wildlife Safari',
          type: 'nature',
          location: destination,
          duration: '4 hours',
          rating: 4.7,
          reviews: 876,
          price: 3200,
          image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=600&fit=crop',
          included: ['Safari vehicle', 'Expert naturalist', 'Binoculars', 'Snacks', 'Photography stops'],
          difficulty: 'Easy',
          ageLimit: 'All ages',
          groupSize: '6-10 people',
          bestseller: true
        },
        {
          id: 7,
          name: 'Kayaking & Snorkeling',
          type: 'water',
          location: destination,
          duration: '3 hours',
          rating: 4.8,
          reviews: 723,
          price: 2400,
          originalPrice: 3000,
          image: 'https://images.unsplash.com/photo-1544551763-92f538a5a2c0?w=800&h=600&fit=crop',
          included: ['Kayak & paddle', 'Snorkel gear', 'Life vest', 'Guide', 'Waterproof bag'],
          difficulty: 'Moderate',
          ageLimit: '12+',
          groupSize: '4-12 people'
        },
        {
          id: 8,
          name: 'Hot Air Balloon Ride',
          type: 'adventure',
          location: destination,
          duration: '2-3 hours',
          rating: 4.9,
          reviews: 445,
          price: 8500,
          originalPrice: 10000,
          image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&h=600&fit=crop',
          included: ['Balloon ride', 'Champagne toast', 'Flight certificate', 'Photos', 'Hotel pickup'],
          difficulty: 'Easy',
          ageLimit: '8+',
          groupSize: '2-8 people',
          bestseller: true
        },
        {
          id: 9,
          name: 'Cooking Class Experience',
          type: 'culture',
          location: destination,
          duration: '3-4 hours',
          rating: 4.7,
          reviews: 567,
          price: 1800,
          image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=600&fit=crop',
          included: ['All ingredients', 'Chef instructor', 'Recipe book', 'Full meal', 'Apron to take home'],
          difficulty: 'Easy',
          ageLimit: 'All ages',
          groupSize: '6-15 people'
        },
        {
          id: 10,
          name: 'Zip Line Canopy Tour',
          type: 'adventure',
          location: destination,
          duration: '2 hours',
          rating: 4.8,
          reviews: 912,
          price: 2000,
          image: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=800&h=600&fit=crop',
          included: ['Safety equipment', 'Instructor', '5 zip lines', 'Photos', 'Refreshments'],
          difficulty: 'Moderate',
          ageLimit: '10+',
          groupSize: '8-15 people'
        },
        {
          id: 11,
          name: 'Surfing Lessons',
          type: 'water',
          location: destination,
          duration: '2 hours',
          rating: 4.6,
          reviews: 634,
          price: 1500,
          image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&h=600&fit=crop',
          included: ['Surfboard', 'Wetsuit', 'Professional instructor', 'Beach access'],
          difficulty: 'Moderate',
          ageLimit: '8+',
          groupSize: '4-8 people'
        },
        {
          id: 12,
          name: 'Photography Tour',
          type: 'culture',
          location: destination,
          duration: '4 hours',
          rating: 4.7,
          reviews: 389,
          price: 1600,
          image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=600&fit=crop',
          included: ['Professional photographer guide', 'Photo tips', 'Best locations', 'Editing basics'],
          difficulty: 'Easy',
          ageLimit: '12+',
          groupSize: '4-10 people'
        }
      ];
      
      setActivities(mockActivities);
      setLoading(false);
    }, 1000);
  }, [location.search]);

  const activityTypes = [
    { id: 'all', label: 'All Activities', icon: FaUmbrellaBeach },
    { id: 'water', label: 'Water Sports', icon: FaWater },
    { id: 'adventure', label: 'Adventure', icon: FaMountain },
    { id: 'nature', label: 'Nature & Wildlife', icon: FaHiking },
    { id: 'culture', label: 'Culture & Food', icon: FaCamera }
  ];

  const filteredActivities = selectedType === 'all' 
    ? activities 
    : activities.filter(activity => activity.type === selectedType);

  const sortedActivities = [...filteredActivities].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      default: return b.reviews - a.reviews;
    }
  });

  const getDifficultyColor = (difficulty?: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-700';
      case 'Moderate': return 'bg-yellow-100 text-yellow-700';
      case 'Challenging': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"
          />
          <p className="mt-4 text-gray-600 font-medium">Finding amazing experiences...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-3">
              Unforgettable Experiences Await
            </h1>
            <p className="text-blue-100 text-lg mb-6">
              Discover {activities.length}+ thrilling activities and adventures
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <FaCheck className="text-green-300" />
                <span>Instant Confirmation</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <FaCheck className="text-green-300" />
                <span>Best Price Guarantee</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <FaCheck className="text-green-300" />
                <span>Free Cancellation</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters */}
        <div className="mb-8 space-y-4">
          <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <FaFilter className="text-gray-500" />
              <h3 className="font-semibold text-gray-900">Filter by Category</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {activityTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedType === type.id
                      ? 'bg-blue-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <type.icon />
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="text-gray-600">
              <span className="font-semibold text-gray-900">{sortedActivities.length}</span> activities found
            </p>
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Activities Grid */}
        <AnimatePresence mode="popLayout">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={activity.image}
                    alt={activity.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  <div className="absolute top-3 left-3 right-3 flex justify-between items-start">
                    {activity.bestseller && (
                      <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                        <FaFire /> Bestseller
                      </span>
                    )}
                    <button
                      onClick={() => toggleFavorite(activity.id)}
                      className={`ml-auto p-2 rounded-full transition-all ${
                        favorites.includes(activity.id)
                          ? 'bg-red-500 text-white'
                          : 'bg-white/90 text-gray-600 hover:bg-white'
                      }`}
                    >
                      <FaHeart />
                    </button>
                  </div>

                  <div className="absolute bottom-3 right-3 bg-white rounded-lg px-3 py-2 shadow-lg">
                    <div className="text-right">
                      {activity.originalPrice && (
                        <p className="text-xs text-gray-500 line-through">₹{activity.originalPrice}</p>
                      )}
                      <p className="text-lg font-bold text-gray-900">₹{activity.price}</p>
                      <p className="text-xs text-gray-600">per person</p>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(activity.difficulty)}`}>
                      {activity.difficulty}
                    </span>
                    <span className="text-xs text-gray-500">{activity.type}</span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {activity.name}
                  </h3>

                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
                      <FaStar className="text-yellow-500 text-sm" />
                      <span className="font-semibold text-gray-900">{activity.rating}</span>
                    </div>
                    <span className="text-sm text-gray-600">({activity.reviews} reviews)</span>
                  </div>

                  <div className="space-y-2 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <FaClock className="text-gray-400" />
                      <span>{activity.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaUsers className="text-gray-400" />
                      <span>{activity.groupSize}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-gray-400" />
                      <span>{activity.location}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-700 mb-2">What's Included:</p>
                    <div className="flex flex-wrap gap-1">
                      {activity.included.slice(0, 3).map((item, idx) => (
                        <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                          {item}
                        </span>
                      ))}
                      {activity.included.length > 3 && (
                        <span className="text-xs text-blue-600 font-medium">
                          +{activity.included.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  <Link
                    to="/"
                    className="block w-full bg-blue-500 hover:bg-blue-600 text-white text-center py-3 rounded-lg font-semibold transition-all shadow-sm hover:shadow-md"
                  >
                    Book Now
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>

        {sortedActivities.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <FaUmbrellaBeach className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No activities found</h3>
            <p className="text-gray-600 mb-6">Try selecting a different category</p>
            <button
              onClick={() => setSelectedType('all')}
              className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
            >
              View All Activities
            </button>
          </motion.div>
        )}

        <div className="mt-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-8 border border-blue-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <FaTicketAlt className="text-4xl text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Easy Booking</h3>
              <p className="text-sm text-gray-600">Book instantly with just a few clicks</p>
            </div>
            <div>
              <FaCheck className="text-4xl text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Verified Activities</h3>
              <p className="text-sm text-gray-600">All activities are safety-checked</p>
            </div>
            <div>
              <FaStar className="text-4xl text-yellow-500 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Best Experiences</h3>
              <p className="text-sm text-gray-600">Curated adventures you'll love</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

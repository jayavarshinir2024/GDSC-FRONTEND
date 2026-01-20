import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import TabNavigation from '../components/TabNavigation';
import SearchForm from '../components/SearchForm';
import FlightSearchForm from '../components/FlightSearchForm';
import ActivitySearchForm from '../components/ActivitySearchForm';
import AirportTransferForm from '../components/AirportTransferForm';
import FlightHotelForm from '../components/FlightHotelForm';
import { FaStar, FaHeart, FaMapMarkerAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const tabFromUrl = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(tabFromUrl || 'hotels');
  
  useEffect(() => {
    if (tabFromUrl) {
      setActiveTab(tabFromUrl);
    }
  }, [tabFromUrl]);

  const renderSearchForm = () => {
    switch (activeTab) {
      case 'hotels':
      case 'homes':
        return <SearchForm />;
      case 'flight-hotel':
        return <FlightHotelForm />;
      case 'flights':
        return <FlightSearchForm />;
      case 'activities':
        return <ActivitySearchForm />;
      case 'transfer':
        return <AirportTransferForm />;
      default:
        return <SearchForm />;
    }
  };

  const popularDestinations = [
    {
      name: 'Goa',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=500&h=350&fit=crop',
      properties: '1,234 properties',
    },
    {
      name: 'Jaipur',
      image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=500&h=350&fit=crop',
      properties: '856 properties',
    },
    {
      name: 'Delhi',
      image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=500&h=350&fit=crop',
      properties: '2,145 properties',
    },
    {
      name: 'Mumbai',
      image: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=500&h=350&fit=crop',
      properties: '1,876 properties',
    },
    {
      name: 'Bangalore',
      image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=500&h=350&fit=crop',
      properties: '1,432 properties',
    },
    {
      name: 'Kerala',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=500&h=350&fit=crop',
      properties: '967 properties',
    },
  ];

  const featuredHotels = [
    {
      id: 1,
      name: 'Taj Mahal Palace',
      city: 'Mumbai',
      rating: 4.8,
      reviews: 1234,
      price: 12500,
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500&h=350&fit=crop',
      amenities: ['Pool', 'Spa', 'WiFi'],
    },
    {
      id: 2,
      name: 'Oberoi Udaivilas',
      city: 'Udaipur',
      rating: 4.9,
      reviews: 987,
      price: 18000,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=350&fit=crop',
      amenities: ['Lake View', 'Restaurant', 'Pool'],
    },
    {
      id: 3,
      name: 'ITC Grand Chola',
      city: 'Chennai',
      rating: 4.7,
      reviews: 756,
      price: 9500,
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500&h=350&fit=crop',
      amenities: ['Spa', 'Gym', 'Restaurant'],
    },
    {
      id: 4,
      name: 'The Leela Palace',
      city: 'Bangalore',
      rating: 4.8,
      reviews: 892,
      price: 11000,
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500&h=350&fit=crop',
      amenities: ['Pool', 'Spa', 'WiFi'],
    },
    {
      id: 5,
      name: 'Rambagh Palace',
      city: 'Jaipur',
      rating: 4.9,
      reviews: 1045,
      price: 15000,
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&h=350&fit=crop',
      amenities: ['Palace View', 'Pool', 'Restaurant'],
    },
  ];

  const weekendGetaways = [
    {
      name: 'Manali',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      distance: '540 km from Delhi',
    },
    {
      name: 'Lonavala',
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop',
      distance: '83 km from Mumbai',
    },
    {
      name: 'Pondicherry',
      image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop',
      distance: '150 km from Chennai',
    },
    {
      name: 'Coorg',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=300&fit=crop',
      distance: '260 km from Bangalore',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Background */}
      <section 
        className="relative h-[600px] bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&h=900&fit=crop)',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/60 via-blue-600/30 to-transparent"></div>
        
        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
          <div className="text-center mb-10">
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Find your perfect stay
            </h1>
            <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto">
              Search hotels, homes, and much more...
            </p>
          </div>

          {/* Search Card */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-5xl mx-auto">
            <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
            <div className="p-6 lg:p-8">
              {renderSearchForm()}
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Trending destinations</h2>
            <p className="text-gray-600 text-lg">Most popular choices for travelers from India</p>
          </div>
          
          <div className="relative">
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
              {popularDestinations.map((dest) => (
                <Link
                  key={dest.name}
                  to={`/search?city=${dest.name}`}
                  className="flex-none w-72 group cursor-pointer snap-start"
                >
                  <div className="relative h-64 rounded-xl overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-2xl font-bold mb-1">{dest.name}</h3>
                      <p className="text-sm text-white/90">{dest.properties}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Featured stays</h2>
            <p className="text-gray-600 text-lg">Handpicked by our travel experts</p>
          </div>
          
          <div className="relative">
            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
              {featuredHotels.map((hotel) => (
                <Link
                  key={hotel.id}
                  to={`/hotel/${hotel.id}`}
                  className="flex-none w-80 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow group snap-start"
                >
                  <div className="relative h-52 overflow-hidden rounded-t-xl">
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <button className="absolute top-3 right-3 p-2 bg-white/90 rounded-full hover:bg-white shadow-lg">
                      <FaHeart className="text-gray-400 hover:text-red-500 transition-colors" />
                    </button>
                  </div>
                  
                  <div className="p-5">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                      {hotel.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 flex items-center gap-1">
                      <FaMapMarkerAlt className="text-gray-400 text-xs" />
                      {hotel.city}
                    </p>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1 bg-blue-600 text-white px-2.5 py-1 rounded text-sm font-semibold">
                        <FaStar className="text-xs" />
                        {hotel.rating}
                      </div>
                      <span className="text-sm text-gray-600">({hotel.reviews} reviews)</span>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      {hotel.amenities.map((amenity) => (
                        <span key={amenity} className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full">
                          {amenity}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-end justify-between pt-4 border-t border-gray-200">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Starting from</p>
                        <p className="text-2xl font-bold text-blue-600">₹{hotel.price.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">per night</p>
                      </div>
                      <button className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors text-sm shadow-sm">
                        View Details
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Weekend Getaways */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Quick getaways</h2>
            <p className="text-gray-600 text-lg">Perfect for a weekend escape</p>
          </div>
          
          <div className="relative">
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
              {weekendGetaways.map((place) => (
                <Link
                  key={place.name}
                  to={`/search?city=${place.name}`}
                  className="flex-none w-64 group cursor-pointer snap-start"
                >
                  <div className="relative h-56 rounded-xl overflow-hidden">
                    <img
                      src={place.image}
                      alt={place.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute bottom-3 left-3 text-white">
                      <h3 className="text-xl font-bold mb-1">{place.name}</h3>
                      <p className="text-sm text-white/90">{place.distance}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-5xl font-bold mb-2">1M+</div>
              <div className="text-blue-100">Properties</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">10M+</div>
              <div className="text-blue-100">Happy Guests</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Customer Support</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">4.8★</div>
              <div className="text-blue-100">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">Why book with us?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            <div className="text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">💰</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Best Price Guarantee</h3>
              <p className="text-gray-600 leading-relaxed">Find a lower price? We'll match it and give you 10% off</p>
            </div>
            
            <div className="text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">🔒</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Secure Booking</h3>
              <p className="text-gray-600 leading-relaxed">Your data is safe with 256-bit SSL encryption</p>
            </div>
            
            <div className="text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">🎁</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Rewards Program</h3>
              <p className="text-gray-600 leading-relaxed">Earn points on every booking and unlock exclusive deals</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

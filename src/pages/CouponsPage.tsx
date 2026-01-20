import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router';
import { 
  FaTag, FaCopy, FaCheck, FaSearch, FaClock, 
  FaPlane, FaHotel, FaUmbrellaBeach, FaGift, 
  FaShare, FaEnvelope, FaPercent
} from 'react-icons/fa';
import { format } from 'date-fns';

interface Coupon {
  id: number;
  code: string;
  title: string;
  description: string;
  discount: string;
  type: 'Hotels' | 'Flights' | 'Activities' | 'Packages';
  expiryDate: Date;
  minSpend?: number;
  maxDiscount?: number;
  featured?: boolean;
}

const coupons: Coupon[] = [
  {
    id: 1,
    code: 'WELCOME50',
    title: 'Welcome Bonus',
    description: 'Get 50% off on your first hotel booking',
    discount: '50% OFF',
    type: 'Hotels',
    expiryDate: new Date('2024-04-30'),
    minSpend: 3000,
    maxDiscount: 2000,
    featured: true
  },
  {
    id: 2,
    code: 'FLIGHT30',
    title: 'Flight Flash Sale',
    description: 'Save 30% on domestic and international flights',
    discount: '30% OFF',
    type: 'Flights',
    expiryDate: new Date('2024-04-25'),
    minSpend: 5000,
    maxDiscount: 3000
  },
  {
    id: 3,
    code: 'STAYCATION25',
    title: 'Weekend Getaway',
    description: 'Book weekend stays with 25% discount',
    discount: '25% OFF',
    type: 'Hotels',
    expiryDate: new Date('2024-04-28'),
    minSpend: 2000,
    maxDiscount: 1500
  },
  {
    id: 4,
    code: 'ADVENTURE40',
    title: 'Adventure Activities',
    description: 'Exciting deals on adventure sports and activities',
    discount: '40% OFF',
    type: 'Activities',
    expiryDate: new Date('2024-05-15'),
    minSpend: 1500,
    maxDiscount: 1000,
    featured: true
  },
  {
    id: 5,
    code: 'LUXURY35',
    title: 'Luxury Hotels',
    description: '35% off on premium and luxury hotel bookings',
    discount: '35% OFF',
    type: 'Hotels',
    expiryDate: new Date('2024-05-10'),
    minSpend: 8000,
    maxDiscount: 4000
  },
  {
    id: 6,
    code: 'PACKAGE45',
    title: 'Complete Package Deal',
    description: 'Flight + Hotel + Activities combo savings',
    discount: '45% OFF',
    type: 'Packages',
    expiryDate: new Date('2024-05-20'),
    minSpend: 10000,
    maxDiscount: 5000,
    featured: true
  },
  {
    id: 7,
    code: 'BEACH20',
    title: 'Beach Destination',
    description: 'Special discount for beach resort bookings',
    discount: '20% OFF',
    type: 'Hotels',
    expiryDate: new Date('2024-04-22'),
    minSpend: 4000,
    maxDiscount: 1500
  },
  {
    id: 8,
    code: 'EARLYBIRD15',
    title: 'Early Bird Special',
    description: 'Book in advance and save on flights',
    discount: '15% OFF',
    type: 'Flights',
    expiryDate: new Date('2024-05-30'),
    minSpend: 3000,
    maxDiscount: 2000
  },
  {
    id: 9,
    code: 'FAMILY35',
    title: 'Family Package',
    description: 'Special rates for family vacations',
    discount: '35% OFF',
    type: 'Packages',
    expiryDate: new Date('2024-05-25'),
    minSpend: 12000,
    maxDiscount: 6000
  },
  {
    id: 10,
    code: 'MUSEUM25',
    title: 'Cultural Tour',
    description: 'Discounts on museum and heritage site tickets',
    discount: '25% OFF',
    type: 'Activities',
    expiryDate: new Date('2024-05-05'),
    minSpend: 1000,
    maxDiscount: 500
  },
  {
    id: 11,
    code: 'WINTER50',
    title: 'Winter Escape',
    description: 'Massive savings on hill station retreats',
    discount: '50% OFF',
    type: 'Hotels',
    expiryDate: new Date('2024-04-20'),
    minSpend: 5000,
    maxDiscount: 3000
  },
  {
    id: 12,
    code: 'LASTMINUTE30',
    title: 'Last Minute Deals',
    description: 'Book within 48 hours and save big',
    discount: '30% OFF',
    type: 'Packages',
    expiryDate: new Date('2024-06-01'),
    minSpend: 7000,
    maxDiscount: 3500
  },
  {
    id: 13,
    code: 'ROMANTIC20',
    title: 'Romantic Getaway',
    description: 'Perfect for honeymoon and couple packages',
    discount: '20% OFF',
    type: 'Packages',
    expiryDate: new Date('2024-05-14'),
    minSpend: 6000,
    maxDiscount: 2500
  },
  {
    id: 14,
    code: 'BUSCLASS',
    title: 'Business Class Upgrade',
    description: 'Get business class at economy prices',
    discount: '₹5000 OFF',
    type: 'Flights',
    expiryDate: new Date('2024-05-08'),
    minSpend: 15000,
    maxDiscount: 5000
  },
  {
    id: 15,
    code: 'FAMILYFUN',
    title: 'Family Fun Activities',
    description: 'Theme parks and entertainment for the family',
    discount: '₹1500 OFF',
    type: 'Activities',
    expiryDate: new Date('2024-05-12'),
    minSpend: 3000,
    maxDiscount: 1500
  }
];

const CouponsPage = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeLeft, setTimeLeft] = useState<{ [key: number]: { days: number; hours: number } }>({});

  // Calculate time left for each coupon
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const newTimeLeft: { [key: number]: { days: number; hours: number } } = {};
      
      coupons.forEach(coupon => {
        const diff = coupon.expiryDate.getTime() - now.getTime();
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        newTimeLeft[coupon.id] = { days: Math.max(0, days), hours: Math.max(0, hours) };
      });
      
      setTimeLeft(newTimeLeft);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000 * 60); // Update every minute
    
    return () => clearInterval(timer);
  }, []);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleShare = async (coupon: Coupon) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: coupon.title,
          text: `${coupon.description} - Use code: ${coupon.code}`,
          url: window.location.href
        });
      } catch (err) {
        console.log('Share failed');
      }
    }
  };

  const filteredCoupons = coupons.filter(coupon => {
    const matchesFilter = activeFilter === 'All' || coupon.type === activeFilter;
    const matchesSearch = coupon.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          coupon.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          coupon.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const featuredCoupons = coupons.filter(c => c.featured);
  const expiringCoupons = coupons
    .filter(c => {
      const daysLeft = timeLeft[c.id]?.days || 0;
      return daysLeft > 0 && daysLeft < 7;
    })
    .sort((a, b) => a.expiryDate.getTime() - b.expiryDate.getTime());

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Hotels': return <FaHotel className="text-sm" />;
      case 'Flights': return <FaPlane className="text-sm" />;
      case 'Activities': return <FaUmbrellaBeach className="text-sm" />;
      case 'Packages': return <FaGift className="text-sm" />;
      default: return <FaTag className="text-sm" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Hotels': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Flights': return 'bg-teal-50 text-teal-700 border-teal-200';
      case 'Activities': return 'bg-green-50 text-green-700 border-green-200';
      case 'Packages': return 'bg-purple-50 text-purple-700 border-purple-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Coupons & Deals
          </h1>
          <p className="text-gray-600">
            Exclusive offers and discounts for your travels
          </p>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <FaTag className="text-xl text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Active Coupons</p>
                <p className="text-xl font-bold text-gray-900">15+ Offers</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <FaPercent className="text-xl text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Max Savings</p>
                <p className="text-xl font-bold text-gray-900">Up to 60%</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <FaGift className="text-xl text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Best Deal</p>
                <p className="text-xl font-bold text-gray-900">₹5,000 OFF</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Featured Banner */}
        {featuredCoupons.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-8 mb-8 text-white relative overflow-hidden shadow-md"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <FaTag className="text-xl" />
                <span className="text-sm font-semibold uppercase tracking-wider">Featured Deal</span>
              </div>
              <h2 className="text-3xl font-bold mb-2">{featuredCoupons[0].title}</h2>
              <p className="text-blue-100 mb-4 text-lg">{featuredCoupons[0].description}</p>
              <div className="flex flex-wrap gap-4 items-center">
                <div 
                  onClick={() => handleCopy(featuredCoupons[0].code)}
                  className="bg-white text-blue-700 px-6 py-3 rounded-lg font-mono font-bold text-lg cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  {featuredCoupons[0].code}
                </div>
                <span className="bg-white/20 px-4 py-2 rounded-lg font-bold">
                  {featuredCoupons[0].discount}
                </span>
                <div className="flex items-center gap-2 text-sm">
                  <FaClock />
                  <span>
                    {timeLeft[featuredCoupons[0].id]?.days || 0} days {timeLeft[featuredCoupons[0].id]?.hours || 0} hours left
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Trending & Expiring Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Trending Coupons */}
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <FaTag className="text-blue-500" />
              <h3 className="text-xl font-bold text-gray-900">Trending Deals</h3>
            </div>
            <div className="space-y-3">
              {featuredCoupons.slice(0, 3).map((coupon) => (
                <div
                  key={coupon.id}
                  className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{coupon.title}</h4>
                      <span className={`text-xs px-2 py-1 rounded-full border ${getTypeColor(coupon.type)} inline-flex items-center gap-1`}>
                        {getTypeIcon(coupon.type)}
                        {coupon.type}
                      </span>
                    </div>
                    <span className="text-gray-700 font-bold">{coupon.discount}</span>
                  </div>
                  <Link 
                    to="/" 
                    className="text-sm text-blue-500 hover:text-blue-600 hover:underline inline-flex items-center gap-1"
                  >
                    Use Now →
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Expiring Soon */}
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <FaClock className="text-orange-500" />
              <h3 className="text-xl font-bold text-gray-900">Expiring Soon</h3>
            </div>
            {expiringCoupons.length > 0 ? (
              <div className="space-y-3">
                {expiringCoupons.slice(0, 3).map((coupon) => (
                  <div
                    key={coupon.id}
                    className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-orange-200 hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">{coupon.title}</h4>
                        <div className="flex items-center gap-2 text-sm text-orange-600">
                          <FaClock className="text-xs" />
                          <span>{timeLeft[coupon.id]?.days || 0}d {timeLeft[coupon.id]?.hours || 0}h left</span>
                        </div>
                      </div>
                      <span className="text-gray-700 font-bold">{coupon.discount}</span>
                    </div>
                    <Link 
                      to="/" 
                      className="text-sm text-orange-600 hover:text-orange-700 hover:underline inline-flex items-center gap-1"
                    >
                      Grab Now →
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No coupons expiring soon</p>
            )}
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-xl p-6 mb-6 border border-gray-200 shadow-sm">
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search coupons by code, title, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-6">
          {['All', 'Hotels', 'Flights', 'Activities', 'Packages'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                activeFilter === filter
                  ? 'bg-blue-500 text-white shadow-sm'
                  : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-300 hover:bg-gray-50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Coupons Grid */}
        <AnimatePresence mode="popLayout">
          {filteredCoupons.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {filteredCoupons.map((coupon, index) => (
                <motion.div
                  key={coupon.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {/* Card Header */}
                  <div className="p-6 bg-gray-50 border-b border-gray-200">
                    <div className="flex justify-between items-start mb-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getTypeColor(coupon.type)} flex items-center gap-1.5`}>
                        {getTypeIcon(coupon.type)}
                        {coupon.type}
                      </span>
                      {coupon.featured && (
                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-semibold border border-yellow-200">
                          Featured
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{coupon.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{coupon.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-gray-700">{coupon.discount}</span>
                      <button
                        onClick={() => handleShare(coupon)}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <FaShare />
                      </button>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    {/* Coupon Code */}
                    <div className="mb-4">
                      <label className="text-xs text-gray-500 uppercase font-semibold mb-1 block">
                        Coupon Code
                      </label>
                      <div className="flex gap-2">
                        <div className="flex-1 bg-gray-50 border border-gray-300 border-dashed rounded-lg px-4 py-3 font-mono font-bold text-gray-900">
                          {coupon.code}
                        </div>
                        <button
                          onClick={() => handleCopy(coupon.code)}
                          className="bg-blue-500 text-white px-4 rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
                        >
                          {copiedCode === coupon.code ? (
                            <>
                              <FaCheck />
                              <span className="hidden sm:inline">Copied</span>
                            </>
                          ) : (
                            <>
                              <FaCopy />
                              <span className="hidden sm:inline">Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      {coupon.minSpend && (
                        <p>• Min. spend: ₹{coupon.minSpend.toLocaleString()}</p>
                      )}
                      {coupon.maxDiscount && (
                        <p>• Max. discount: ₹{coupon.maxDiscount.toLocaleString()}</p>
                      )}
                      <p className="flex items-center gap-2">
                        <FaClock className="text-gray-400" />
                        <span>
                          {timeLeft[coupon.id]?.days || 0} days {timeLeft[coupon.id]?.hours || 0} hours left
                        </span>
                      </p>
                      <p className="text-xs text-gray-500">
                        Expires: {format(coupon.expiryDate, 'MMM dd, yyyy')}
                      </p>
                    </div>

                    {/* Action Button */}
                    <Link
                      to="/"
                      className="block w-full bg-blue-500 text-white text-center py-3 rounded-lg font-semibold hover:bg-blue-600 transition-all shadow-sm"
                    >
                      Book Now
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="text-gray-400 mb-4">
                <FaTag className="text-6xl mx-auto mb-4" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No coupons found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your filters or search query</p>
              <button
                onClick={() => {
                  setActiveFilter('All');
                  setSearchQuery('');
                }}
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* How to Use Section */}
        <div className="bg-white rounded-xl p-8 mb-8 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to Use Coupons</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: 1, title: 'Browse Deals', desc: 'Explore our exclusive offers', icon: FaSearch },
              { step: 2, title: 'Copy Code', desc: 'Click to copy your coupon', icon: FaCopy },
              { step: 3, title: 'Book Travel', desc: 'Start your booking journey', icon: FaPlane },
              { step: 4, title: 'Apply & Save', desc: 'Paste code at checkout', icon: FaTag }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-gray-200">
                  <item.icon className="text-2xl text-gray-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.step}. {item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-8 text-white text-center shadow-md">
          <FaEnvelope className="text-4xl mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Never Miss a Deal!</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Subscribe to our newsletter and get exclusive coupons delivered to your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              Subscribe
            </button>
          </div>
        </div>

        {/* Terms & Conditions */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>* Terms and conditions apply. Discounts cannot be combined with other offers.</p>
        </div>
      </div>
    </div>
  );
};

export default CouponsPage;

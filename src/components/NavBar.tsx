import { Link } from 'react-router';
import { FaPlane, FaBus, FaTicketAlt, FaTag, FaEllipsisH, FaBars, FaTimes, FaCamera } from 'react-icons/fa';
import { useState, useEffect, useRef } from 'react';

export default function NavBar() {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    }

    if (showMenu) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showMenu]);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-gray-800">staybook</span>
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              </div>
            </div>
          </Link>

          {/* Main Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            <Link 
              to="/?tab=flight-hotel" 
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors relative group"
            >
              <FaPlane className="text-sm" />
              <span className="font-medium">Flight + Hotel</span>
              <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded font-semibold">
                Bundle and save!
              </span>
            </Link>

            <Link 
              to="/?tab=hotels" 
              className="text-gray-700 hover:text-gray-900 transition-colors font-medium"
            >
              Hotels & Homes
            </Link>

            <Link 
              to="/?tab=transfer"
              className="flex items-center gap-1.5 text-gray-700 hover:text-gray-900 transition-colors font-medium relative"
            >
              <FaBus className="text-sm" />
              <span>Transport</span>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded font-semibold">
                New!
              </span>
            </Link>

            <Link 
              to="/?tab=activities" 
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors font-medium"
            >
              <FaCamera className="text-sm" />
              Activities
            </Link>

            <Link 
              to="/coupons" 
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors font-medium"
            >
              <FaTag className="text-sm" />
              Coupons & Deals
            </Link>

            <button className="text-gray-700 hover:text-gray-900 transition-colors">
              <FaEllipsisH />
            </button>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            <button className="hidden sm:flex items-center gap-1.5 text-gray-700 hover:text-gray-900">
              <img 
                src="https://flagcdn.com/w40/in.png" 
                alt="India" 
                className="w-5 h-3.5 object-cover rounded-sm"
              />
            </button>
            
            <span className="hidden sm:inline text-gray-700 font-medium text-sm">Rs.</span>

            <Link 
              to="/signin" 
              className="text-blue-600 hover:text-blue-700 font-medium text-sm hidden sm:inline"
            >
              Sign in
            </Link>

            <Link 
              to="/signup" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium text-sm transition-colors hidden sm:inline shadow-sm"
            >
              Create account
            </Link>

            <button 
              onClick={() => setShowMenu(!showMenu)}
              className="lg:hidden text-gray-700"
            >
              <FaBars className="text-xl" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMenu && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowMenu(false)}></div>
          <div ref={menuRef} className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-gray-800">Menu</h2>
                <button onClick={() => setShowMenu(false)} className="text-gray-600 hover:text-gray-800">
                  <FaTimes className="text-2xl" />
                </button>
              </div>

              <div className="space-y-4">
                <Link 
                  to="/?tab=flight-hotel" 
                  onClick={() => setShowMenu(false)}
                  className="flex items-center gap-3 p-3 hover:bg-gray-100 rounded-lg"
                >
                  <FaPlane className="text-blue-600" />
                  <span className="font-medium">Flight + Hotel</span>
                </Link>

                <Link 
                  to="/?tab=hotels" 
                  onClick={() => setShowMenu(false)}
                  className="flex items-center gap-3 p-3 hover:bg-gray-100 rounded-lg"
                >
                  <span className="font-medium">Hotels & Homes</span>
                </Link>

                <Link 
                  to="/?tab=transfer" 
                  onClick={() => setShowMenu(false)}
                  className="flex items-center gap-3 p-3 hover:bg-gray-100 rounded-lg"
                >
                  <FaBus className="text-blue-600" />
                  <span className="font-medium">Transport</span>
                </Link>

                <Link 
                  to="/?tab=activities" 
                  onClick={() => setShowMenu(false)}
                  className="flex items-center gap-3 p-3 hover:bg-gray-100 rounded-lg"
                >
                  <FaTicketAlt className="text-blue-600" />
                  <span className="font-medium">Activities</span>
                </Link>

                <Link 
                  to="/coupons" 
                  onClick={() => setShowMenu(false)}
                  className="flex items-center gap-3 p-3 hover:bg-gray-100 rounded-lg"
                >
                  <FaTag className="text-blue-600" />
                  <span className="font-medium">Coupons & Deals</span>
                </Link>

                <div className="border-t pt-4 mt-4">
                  <Link 
                    to="/signin" 
                    onClick={() => setShowMenu(false)}
                    className="block w-full text-center text-blue-600 font-medium py-3 hover:bg-blue-50 rounded-lg mb-2"
                  >
                    Sign in
                  </Link>
                  <Link 
                    to="/signup" 
                    onClick={() => setShowMenu(false)}
                    className="block w-full text-center bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700"
                  >
                    Create account
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

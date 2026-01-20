import { Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { motion } from 'framer-motion';
import NavBar from './components/NavBar';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import HotelPage from './pages/HotelPage';
import ConfirmationPage from './pages/ConfirmationPage';
import NotFoundPage from './pages/NotFoundPage';
import FlightsResultPage from './pages/FlightsResultPage';
import ActivitiesResultPage from './pages/ActivitiesResultPage';
import TransferResultPage from './pages/TransferResultPage';
import FlightHotelResultPage from './pages/FlightHotelResultPage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import CouponsPage from './pages/CouponsPage';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50">
        <NavBar />
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/flights" element={<FlightsResultPage />} />
            <Route path="/activities" element={<ActivitiesResultPage />} />
            <Route path="/transfers" element={<TransferResultPage />} />
            <Route path="/flight-hotel" element={<FlightHotelResultPage />} />
            <Route path="/hotel/:id" element={<HotelPage />} />
            <Route path="/confirmation" element={<ConfirmationPage />} />
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/coupons" element={<CouponsPage />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </motion.main>
        
        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-20">
          <div className="container mx-auto px-4 py-8">
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-gray-600 font-medium"
              >
                StayBook • Your effortless hotel booking experience
              </motion.div>
              <div className="text-sm text-gray-400 mt-2">
                Built with React, TypeScript, and Tailwind CSS
              </div>
            </div>
          </div>
        </footer>
      </div>
      
      {/* React Query Devtools */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

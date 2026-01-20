// Core Types
export interface Hotel {
  id: string;
  name: string;
  city: string;
  country: string;
  address: string;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  images: string[];
  amenities: string[];
  propertyType: 'hotel' | 'resort' | 'apartment' | 'villa' | 'hostel';
  description: string;
  latitude: number;
  longitude: number;
  discount?: number;
  featured?: boolean;
  rooms: Room[];
}

export interface Room {
  id: string;
  hotelId: string;
  name: string;
  description: string;
  maxGuests: number;
  pricePerNight: number;
  images: string[];
  amenities: string[];
  bedType: string;
  size: number;
  available: boolean;
}

export interface SearchParams {
  city: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export interface SearchFilters {
  priceRange: [number, number];
  rating: number[];
  propertyTypes: string[];
  amenities: string[];
}

export interface Booking {
  id: string;
  hotelId: string;
  roomId: string;
  userId: string;
  checkIn: string;
  checkOut: string;
  guests: {
    adults: number;
    children: number;
  };
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  guestDetails: GuestDetails;
  createdAt: string;
}

export interface GuestDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests?: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  wishlist: string[];
  bookings: string[];
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

export interface Review {
  id: string;
  hotelId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
  helpful: number;
}

export interface Deal {
  id: string;
  hotelId: string;
  title: string;
  description: string;
  discount: number;
  validUntil: string;
  image: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  hotelCount: number;
  popular: boolean;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// Sort & Filter Options
export type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'rating' | 'popularity';

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  duration?: number;
}

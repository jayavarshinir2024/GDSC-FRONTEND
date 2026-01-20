import { Hotel, Room, SearchParams, PaginatedResponse, Review, Deal, Destination } from '@/types';

// Mock data generators
const cities = ['Goa', 'Bengaluru', 'Jaipur', 'Manali', 'Mumbai', 'Delhi', 'Udaipur', 'Kerala'];
const propertyTypes = ['hotel', 'resort', 'apartment', 'villa'] as const;
const amenitiesList = ['WiFi', 'Pool', 'Gym', 'Spa', 'Restaurant', 'Parking', 'Room Service', 'Airport Shuttle'];

function generateHotel(id: string, city: string): Hotel {
  const basePrice = 3000 + Math.random() * 8000;
  const rating = 4.0 + Math.random() * 1.0;
  
  return {
    id,
    name: `${['Grand', 'Royal', 'Premium', 'Luxury', 'Heritage'][Math.floor(Math.random() * 5)]} ${city} ${['Hotel', 'Resort', 'Suites'][Math.floor(Math.random() * 3)]}`,
    city,
    country: 'India',
    address: `${Math.floor(Math.random() * 500) + 1} Main Street, ${city}`,
    rating: Number(rating.toFixed(1)),
    reviewCount: Math.floor(Math.random() * 2000) + 100,
    pricePerNight: Math.round(basePrice / 100) * 100,
    images: [
      `https://images.unsplash.com/photo-${1501117716987 + Math.floor(Math.random() * 1000000)}?auto=format&fit=crop&w=1600&q=80`,
      `https://images.unsplash.com/photo-${1520250497591 + Math.floor(Math.random() * 1000000)}?auto=format&fit=crop&w=1600&q=80`,
      `https://images.unsplash.com/photo-${1566073771259 + Math.floor(Math.random() * 1000000)}?auto=format&fit=crop&w=1600&q=80`,
    ],
    amenities: amenitiesList.slice(0, Math.floor(Math.random() * 4) + 4),
    propertyType: propertyTypes[Math.floor(Math.random() * propertyTypes.length)],
    description: `Experience luxury and comfort at ${city}'s finest accommodation. Modern amenities, exceptional service, and stunning views await you.`,
    latitude: 10 + Math.random() * 20,
    longitude: 70 + Math.random() * 20,
    discount: Math.random() > 0.7 ? Math.floor(Math.random() * 30) + 10 : undefined,
    featured: Math.random() > 0.8,
    rooms: generateRooms(id),
  };
}

function generateRooms(hotelId: string): Room[] {
  const roomTypes = ['Deluxe', 'Premium', 'Suite', 'Executive'];
  return roomTypes.map((type, index) => ({
    id: `${hotelId}-room-${index}`,
    hotelId,
    name: `${type} Room`,
    description: `Spacious ${type.toLowerCase()} room with modern amenities and comfortable bedding.`,
    maxGuests: index + 2,
    pricePerNight: 3000 + (index * 1500),
    images: [
      `https://images.unsplash.com/photo-${1560448204 + index * 1000}?auto=format&fit=crop&w=1600&q=80`,
    ],
    amenities: ['WiFi', 'TV', 'AC', 'Mini Bar'].slice(0, index + 2),
    bedType: ['King', 'Queen', 'Twin'][Math.floor(Math.random() * 3)],
    size: 25 + (index * 10),
    available: Math.random() > 0.2,
  }));
}

// Simulated API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  searchHotels: async (params: SearchParams): Promise<PaginatedResponse<Hotel>> => {
    await delay(800);
    
    const city = params.city || cities[Math.floor(Math.random() * cities.length)];
    const hotels = Array.from({ length: 20 }, (_, i) => 
      generateHotel(`hotel-${city.toLowerCase()}-${i}`, city)
    );
    
    return {
      data: hotels,
      total: hotels.length,
      page: 1,
      pageSize: 20,
      hasMore: false,
    };
  },

  getHotelById: async (id: string): Promise<Hotel> => {
    await delay(500);
    const city = cities[Math.floor(Math.random() * cities.length)];
    return generateHotel(id, city);
  },

  getHotelReviews: async (hotelId: string): Promise<Review[]> => {
    await delay(400);
    return Array.from({ length: 10 }, (_, i) => ({
      id: `review-${i}`,
      hotelId,
      userId: `user-${i}`,
      userName: `Guest ${i + 1}`,
      rating: 4 + Math.random(),
      comment: 'Great stay! The hotel exceeded our expectations with excellent service and clean rooms.',
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      helpful: Math.floor(Math.random() * 50),
    }));
  },

  getDeals: async (): Promise<Deal[]> => {
    await delay(300);
    return cities.slice(0, 4).map((city, i) => ({
      id: `deal-${i}`,
      hotelId: `hotel-${city.toLowerCase()}-0`,
      title: `${city} Special - Up to 40% Off`,
      description: `Limited time offer for ${city} hotels`,
      discount: 25 + Math.floor(Math.random() * 20),
      validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      image: `https://images.unsplash.com/photo-${1501117716987 + i * 1000}?auto=format&fit=crop&w=800&q=80`,
    }));
  },

  getDestinations: async (): Promise<Destination[]> => {
    await delay(300);
    return cities.map((city, i) => ({
      id: `dest-${i}`,
      name: city,
      country: 'India',
      image: `https://images.unsplash.com/photo-${1578683010236 + i * 1000}?auto=format&fit=crop&w=800&q=80`,
      hotelCount: Math.floor(Math.random() * 200) + 50,
      popular: i < 4,
    }));
  },

  createBooking: async (data: any) => {
    await delay(1000);
    return {
      id: `booking-${Date.now()}`,
      ...data,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
  },

  login: async (email: string, password: string) => {
    await delay(800);
    if (email && password) {
      return {
        user: {
          id: 'user-1',
          email,
          firstName: 'John',
          lastName: 'Doe',
          wishlist: [],
          bookings: [],
        },
        token: 'mock-jwt-token-' + Date.now(),
      };
    }
    throw new Error('Invalid credentials');
  },

  register: async (data: any) => {
    await delay(800);
    return {
      user: {
        id: 'user-new',
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        wishlist: [],
        bookings: [],
      },
      token: 'mock-jwt-token-' + Date.now(),
    };
  },
};

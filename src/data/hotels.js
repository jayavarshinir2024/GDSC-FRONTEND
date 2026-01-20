import { hashStringToUnitFloat, titleCaseCity } from '../lib/hash.js';

export const hotels = [
  {
    id: 'seaview-haven',
    name: 'Seaview Haven Hotel',
    city: 'Goa',
    country: 'India',
    rating: 4.6,
    reviews: 1248,
    pricePerNight: 5499,
    tags: ['Sea view', 'Breakfast included', 'Pool'],
    description:
      'Wake up to ocean breezes and sunset views. A relaxed stay with a pool, modern rooms, and easy beach access.',
    amenities: ['Free Wi‑Fi', 'Pool', 'Breakfast', 'Gym', 'Airport pickup'],
    images: [
      'https://images.unsplash.com/photo-1501117716987-c8e1ecb210d4?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80'
    ]
  },
  {
    id: 'citylight-suites',
    name: 'Citylight Suites',
    city: 'Bengaluru',
    country: 'India',
    rating: 4.4,
    reviews: 932,
    pricePerNight: 4399,
    tags: ['Central', 'Work desk', 'Fast Wi‑Fi'],
    description:
      'Designed for comfort and productivity with quiet rooms, fast Wi‑Fi, and great access to the city center.',
    amenities: ['Free Wi‑Fi', '24x7 desk', 'Breakfast', 'Laundry', 'Parking'],
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1551887373-6f5f92e6c3b8?auto=format&fit=crop&w=1600&q=80'
    ]
  },
  {
    id: 'heritage-courtyard',
    name: 'Heritage Courtyard',
    city: 'Jaipur',
    country: 'India',
    rating: 4.7,
    reviews: 2103,
    pricePerNight: 6299,
    tags: ['Heritage', 'Rooftop', 'Great food'],
    description:
      'A heritage-inspired stay with warm hospitality, a rooftop dining experience, and stunning city views.',
    amenities: ['Free Wi‑Fi', 'Restaurant', 'Rooftop', 'Room service', 'Tour desk'],
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1551887373-6f5f92e6c3b8?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80'
    ]
  },
  {
    id: 'mountain-mist-lodge',
    name: 'Mountain Mist Lodge',
    city: 'Manali',
    country: 'India',
    rating: 4.5,
    reviews: 788,
    pricePerNight: 4999,
    tags: ['Mountain view', 'Bonfire', 'Cozy'],
    description:
      'A cozy lodge with mountain views, warm lighting, and evenings by the bonfire. Perfect for a calm reset.',
    amenities: ['Free Wi‑Fi', 'Bonfire', 'Breakfast', 'Heater', 'Parking'],
    images: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1600&q=80'
    ]
  }
];

function normalizeCity(input) {
  return (input || '').trim().toLowerCase();
}

function citySlugFromInput(input) {
  return normalizeCity(input).replace(/\s+/g, '-');
}

function withCityLocalization(baseHotel, cityInput) {
  const slug = citySlugFromInput(cityInput);
  const city = titleCaseCity(cityInput);
  const r = hashStringToUnitFloat(`${slug}:${baseHotel.id}`);

  const priceJitter = 0.85 + r * 0.3; // 0.85x .. 1.15x
  const ratingJitter = (r - 0.5) * 0.25; // -0.125 .. +0.125
  const reviewsJitter = 0.7 + r * 0.8;

  return {
    ...baseHotel,
    id: `${slug}-${baseHotel.id}`,
    city,
    name: `${baseHotel.name} • ${city}`,
    pricePerNight: Math.round((baseHotel.pricePerNight * priceJitter) / 50) * 50,
    rating: Math.max(4.0, Math.min(4.9, Number((baseHotel.rating + ratingJitter).toFixed(1)))),
    reviews: Math.max(120, Math.round(baseHotel.reviews * reviewsJitter))
  };
}

export function getHotelsForCity(cityQuery) {
  const q = normalizeCity(cityQuery);
  if (!q) return hotels;

  const matches = hotels.filter((h) => normalizeCity(h.city).includes(q));
  if (matches.length > 0) return matches;

  // No dataset match — still return listings, but “localized” to the city.
  // This keeps UX functional for any city input without relying on a paid API.
  return hotels.map((h) => withCityLocalization(h, cityQuery));
}

export function getHotelById(id) {
  const direct = hotels.find((h) => h.id === id);
  if (direct) return direct;

  // If the ID is a generated one, it will look like: <city-slug>-<baseId>
  for (const base of hotels) {
    const suffix = `-${base.id}`;
    if (!id.endsWith(suffix)) continue;

    const slug = id.slice(0, -suffix.length);
    const cityGuess = titleCaseCity(slug.replace(/-/g, ' '));
    return withCityLocalization(base, cityGuess);
  }

  return null;
}

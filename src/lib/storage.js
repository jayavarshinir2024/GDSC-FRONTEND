const KEY = 'staybook:favorites:v1';
const RECENT_KEY = 'staybook:recent-searches:v1';

export function readFavorites() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return new Set();
    return new Set(arr.filter((x) => typeof x === 'string'));
  } catch {
    return new Set();
  }
}

export function writeFavorites(favSet) {
  try {
    localStorage.setItem(KEY, JSON.stringify(Array.from(favSet)));
  } catch {
    // ignore
  }
}

export function readRecentSearches() {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr
      .filter((x) => x && typeof x === 'object')
      .slice(0, 8);
  } catch {
    return [];
  }
}

export function pushRecentSearch(search) {
  const city = (search?.city || '').trim();
  const checkIn = search?.checkIn || '';
  const checkOut = search?.checkOut || '';
  const guests = Number(search?.guests || 2);
  if (!city || !checkIn || !checkOut) return;

  const nextItem = { city, checkIn, checkOut, guests, ts: Date.now() };

  try {
    const current = readRecentSearches();
    const key = `${city.toLowerCase()}|${checkIn}|${checkOut}|${guests}`;
    const deduped = current.filter((x) => `${String(x.city).toLowerCase()}|${x.checkIn}|${x.checkOut}|${Number(x.guests || 2)}` !== key);
    const next = [nextItem, ...deduped].slice(0, 6);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

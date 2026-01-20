export function formatINR(amount) {
  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  } catch {
    return `₹${Math.round(amount)}`;
  }
}

export function clampInt(value, min, max) {
  const n = Number.parseInt(value, 10);
  if (Number.isNaN(n)) return min;
  return Math.min(max, Math.max(min, n));
}

export function nightsBetween(checkInISO, checkOutISO) {
  if (!checkInISO || !checkOutISO) return 0;
  const start = new Date(checkInISO);
  const end = new Date(checkOutISO);
  const ms = end.getTime() - start.getTime();
  const nights = Math.ceil(ms / (1000 * 60 * 60 * 24));
  return Number.isFinite(nights) ? Math.max(0, nights) : 0;
}

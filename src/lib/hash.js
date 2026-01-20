export function hashStringToUnitFloat(input) {
  // Deterministic 32-bit hash -> [0, 1)
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  // Convert uint32 to [0, 1)
  return (hash >>> 0) / 4294967296;
}

export function titleCaseCity(city) {
  const trimmed = (city || '').trim();
  if (!trimmed) return '';
  return trimmed
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

import NodeCache from 'node-cache';

// Cache configuration: TTL of 1 hour (3600 seconds)
const cache = new NodeCache({ stdTTL: 3600, checkperiod: 600 });

/**
 * Get cached airport data
 */
export function getCachedAirport(iataCode: string): any | undefined {
  return cache.get(`airport:${iataCode.toUpperCase()}`);
}

/**
 * Set airport data in cache
 */
export function setCachedAirport(iataCode: string, data: any): void {
  cache.set(`airport:${iataCode.toUpperCase()}`, data);
}

/**
 * Clear cache for a specific airport
 */
export function clearCachedAirport(iataCode: string): void {
  cache.del(`airport:${iataCode.toUpperCase()}`);
}

/**
 * Clear all cache
 */
export function clearAllCache(): void {
  cache.flushAll();
}

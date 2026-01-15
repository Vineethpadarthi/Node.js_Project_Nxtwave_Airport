/**
 * Validates IATA code format
 * IATA codes are 3 uppercase letters
 */
export function validateIataCode(iataCode: string): { valid: boolean; error?: string } {
  if (!iataCode) {
    return { valid: false, error: 'IATA code is required' };
  }

  if (typeof iataCode !== 'string') {
    return { valid: false, error: 'IATA code must be a string' };
  }

  if (iataCode.length !== 3) {
    return { valid: false, error: 'IATA code must be exactly 3 characters' };
  }

  if (!/^[A-Z]{3}$/.test(iataCode.toUpperCase())) {
    return { valid: false, error: 'IATA code must contain only uppercase letters' };
  }

  return { valid: true };
}

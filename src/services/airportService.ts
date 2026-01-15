import { AppDataSource } from '../config/database';
import { Airport } from '../entities/Airport';
import { AppError } from '../utils/errors';
import { logger } from '../utils/logger';
import { getCachedAirport, setCachedAirport } from '../utils/cache';

/**
 * Service to handle airport-related operations
 */
export class AirportService {
  /**
   * Get airport information by IATA code
   * Uses a single query with relations to fetch Airport, City, and Country data
   */
  async getAirportByIataCode(iataCode: string): Promise<any> {
    // Check cache first
    const cachedData = getCachedAirport(iataCode);
    if (cachedData) {
      logger.info(`Cache hit for IATA code: ${iataCode}`);
      return cachedData;
    }

    logger.info(`Fetching airport data for IATA code: ${iataCode}`);

    const airportRepository = AppDataSource.getRepository(Airport);

    // Single query with relations to fetch Airport, City, and Country
    const airport = await airportRepository.findOne({
      where: { iata_code: iataCode.toUpperCase() },
      relations: {
        city: {
          country: true,
        },
      },
    });

    if (!airport) {
      logger.warn(`Airport not found for IATA code: ${iataCode}`);
      throw new AppError(`Airport with IATA code '${iataCode}' not found`, 404);
    }

    // Format response according to specification
    const response = {
      airport: {
        id: airport.id,
        icao_code: airport.icao_code,
        iata_code: airport.iata_code,
        name: airport.name,
        type: airport.type,
        latitude_deg: parseFloat(airport.latitude_deg.toString()),
        longitude_deg: parseFloat(airport.longitude_deg.toString()),
        elevation_ft: airport.elevation_ft,
        address: {
          city: airport.city
            ? {
                id: airport.city.id,
                name: airport.city.name,
                country_id: airport.city.country_id,
                is_active: airport.city.is_active,
                lat: airport.city.lat ? parseFloat(airport.city.lat.toString()) : null,
                long: airport.city.long ? parseFloat(airport.city.long.toString()) : null,
              }
            : null,
          country: airport.city?.country
            ? {
                id: airport.city.country.id,
                name: airport.city.country.name,
                country_code_two: airport.city.country.country_code_two,
                country_code_three: airport.city.country.country_code_three,
                mobile_code: airport.city.country.mobile_code,
                continent_id: airport.city.country.continent_id,
              }
            : null,
        },
      },
    };

    // Cache the response
    setCachedAirport(iataCode, response);
    logger.info(`Successfully fetched and cached airport data for IATA code: ${iataCode}`);

    return response;
  }
}

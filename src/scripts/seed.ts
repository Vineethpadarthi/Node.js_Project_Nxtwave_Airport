import 'reflect-metadata';
import { AppDataSource } from '../config/database';
import { Country } from '../entities/Country';
import { City } from '../entities/City';
import { Airport } from '../entities/Airport';
import { logger } from '../utils/logger';

/**
 * Seed script to populate the database with sample airport data
 * This includes the example from the requirements (AGR - Agra Airport)
 */
async function seed() {
  try {
    await AppDataSource.initialize();
    logger.info('Database connection established for seeding');

    const countryRepository = AppDataSource.getRepository(Country);
    const cityRepository = AppDataSource.getRepository(City);
    const airportRepository = AppDataSource.getRepository(Airport);

    // Clear existing data (optional - comment out if you want to keep existing data)
    await airportRepository.clear();
    await cityRepository.clear();
    await countryRepository.clear();
    logger.info('Cleared existing data');

    // Create Country: India
    const india = countryRepository.create({
      name: 'India',
      country_code_two: 'IN',
      country_code_three: 'IND',
      mobile_code: 91,
      continent_id: 1,
    });
    const savedIndia = await countryRepository.save(india);
    logger.info(`Created country: ${savedIndia.name}`);

    // Create City: Agra
    const agra = cityRepository.create({
      name: 'Agra',
      country_id: savedIndia.id,
      is_active: true,
      lat: 27.18,
      long: 78.02,
    });
    const savedAgra = await cityRepository.save(agra);
    logger.info(`Created city: ${savedAgra.name}`);

    // Create Airport: Agra Airport
    const agraAirport = airportRepository.create({
      icao_code: 'VIAG',
      iata_code: 'AGR',
      name: 'Agra Airport / Agra Air Force Station',
      type: 'medium_airport',
      latitude_deg: 27.157683,
      longitude_deg: 77.960942,
      elevation_ft: 551,
      city_id: savedAgra.id,
    });
    await airportRepository.save(agraAirport);
    logger.info(`Created airport: ${agraAirport.name} (${agraAirport.iata_code})`);

    // Add more sample airports for testing
    const delhi = cityRepository.create({
      name: 'New Delhi',
      country_id: savedIndia.id,
      is_active: true,
      lat: 28.6139,
      long: 77.209,
    });
    const savedDelhi = await cityRepository.save(delhi);
    logger.info(`Created city: ${savedDelhi.name}`);

    const delhiAirport = airportRepository.create({
      icao_code: 'VIDP',
      iata_code: 'DEL',
      name: 'Indira Gandhi International Airport',
      type: 'large_airport',
      latitude_deg: 28.5562,
      longitude_deg: 77.1000,
      elevation_ft: 777,
      city_id: savedDelhi.id,
    });
    await airportRepository.save(delhiAirport);
    logger.info(`Created airport: ${delhiAirport.name} (${delhiAirport.iata_code})`);

    // Create USA country
    const usa = countryRepository.create({
      name: 'United States',
      country_code_two: 'US',
      country_code_three: 'USA',
      mobile_code: 1,
      continent_id: 2,
    });
    const savedUSA = await countryRepository.save(usa);
    logger.info(`Created country: ${savedUSA.name}`);

    const newYork = cityRepository.create({
      name: 'New York',
      country_id: savedUSA.id,
      is_active: true,
      lat: 40.7128,
      long: -74.0060,
    });
    const savedNewYork = await cityRepository.save(newYork);
    logger.info(`Created city: ${savedNewYork.name}`);

    const jfkAirport = airportRepository.create({
      icao_code: 'KJFK',
      iata_code: 'JFK',
      name: 'John F. Kennedy International Airport',
      type: 'large_airport',
      latitude_deg: 40.6398,
      longitude_deg: -73.7789,
      elevation_ft: 13,
      city_id: savedNewYork.id,
    });
    await airportRepository.save(jfkAirport);
    logger.info(`Created airport: ${jfkAirport.name} (${jfkAirport.iata_code})`);

    // Create an airport without city/country (to test null handling)
    const orphanAirport = airportRepository.create({
      icao_code: 'TEST',
      iata_code: 'TST',
      name: 'Test Airport',
      type: 'small_airport',
      latitude_deg: 0.0,
      longitude_deg: 0.0,
      elevation_ft: 0,
      city_id: null,
    });
    await airportRepository.save(orphanAirport);
    logger.info(`Created airport: ${orphanAirport.name} (${orphanAirport.iata_code}) without city`);

    logger.info('Seeding completed successfully!');
    logger.info('Sample IATA codes to test: AGR, DEL, JFK, TST');
  } catch (error) {
    logger.error('Error during seeding', error);
    throw error;
  } finally {
    await AppDataSource.destroy();
  }
}

seed()
  .then(() => {
    logger.info('Seed script completed');
    process.exit(0);
  })
  .catch((error) => {
    logger.error('Seed script failed', error);
    process.exit(1);
  });

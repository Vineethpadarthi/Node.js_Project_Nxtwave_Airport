import { Router, Request, Response } from 'express';
import { AirportService } from '../services/airportService';
import { validateIataCode } from '../utils/validation';
import { handleError, AppError } from '../utils/errors';
import { logger } from '../utils/logger';

const router = Router();
const airportService = new AirportService();

/**
 * GET /api/airport/:iata_code
 * Retrieves detailed information about an airport using the IATA code
 */
router.get('/:iata_code', async (req: Request, res: Response) => {
  const startTime = Date.now();
  const { iata_code } = req.params;

  try {
    // Validate IATA code
    const validation = validateIataCode(iata_code);
    if (!validation.valid) {
      logger.warn(`Invalid IATA code: ${iata_code} - ${validation.error}`);
      throw new AppError(validation.error || 'Invalid IATA code', 400);
    }

    // Get airport information
    const airportData = await airportService.getAirportByIataCode(iata_code);

    const duration = Date.now() - startTime;
    logger.info(`API request completed in ${duration}ms for IATA code: ${iata_code}`);

    res.json(airportData);
  } catch (error: any) {
    const duration = Date.now() - startTime;
    logger.error(`API request failed after ${duration}ms for IATA code: ${iata_code}`, {
      error: error.message,
      stack: error.stack,
    });
    handleError(error, res);
  }
});

export default router;

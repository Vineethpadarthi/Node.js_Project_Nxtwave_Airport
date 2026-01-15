# Quick Start Guide

## Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the project:**
   ```bash
   npm run build
   ```

3. **Seed the database:**
   ```bash
   npm run seed
   ```

4. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

## Testing the API

The server will start on `http://localhost:3000` (or the port specified in the PORT environment variable).

### Test Endpoints

**Valid Airport (AGR - Agra Airport):**
```bash
curl http://localhost:3000/api/airport/AGR
```

**Other Sample Airports:**
- `DEL` - Indira Gandhi International Airport, New Delhi
- `JFK` - John F. Kennedy International Airport, New York
- `TST` - Test Airport (without city/country - returns null)

**Invalid IATA Code (Validation Test):**
```bash
curl http://localhost:3000/api/airport/AG
# Returns: 400 Bad Request - "IATA code must be exactly 3 characters"
```

**Non-existent Airport:**
```bash
curl http://localhost:3000/api/airport/XXX
# Returns: 404 Not Found - "Airport with IATA code 'XXX' not found"
```

**Health Check:**
```bash
curl http://localhost:3000/health
```

## Expected Response Format

```json
{
  "airport": {
    "id": 1,
    "icao_code": "VIAG",
    "iata_code": "AGR",
    "name": "Agra Airport / Agra Air Force Station",
    "type": "medium_airport",
    "latitude_deg": 27.157683,
    "longitude_deg": 77.960942,
    "elevation_ft": 551,
    "address": {
      "city": {
        "id": 1,
        "name": "Agra",
        "country_id": 1,
        "is_active": true,
        "lat": 27.18,
        "long": 78.02
      },
      "country": {
        "id": 1,
        "name": "India",
        "country_code_two": "IN",
        "country_code_three": "IND",
        "mobile_code": 91,
        "continent_id": 1
      }
    }
  }
}
```

## Database

The SQLite database file (`airport.db`) will be created automatically in the project root directory when you first run the application or seed script.

## Logs

- `error.log` - Error logs only
- `combined.log` - All logs (info, warn, error)

## Features Implemented

✅ **Database Design**: Three-table relational schema (Airport, City, Country)  
✅ **API Endpoint**: GET /api/airport/:iata_code  
✅ **Single Query**: Uses TypeORM relations for efficient data fetching  
✅ **Validation**: IATA code format validation  
✅ **Error Handling**: Comprehensive error handling with appropriate HTTP status codes  
✅ **Logging**: Winston logger with file and console transports  
✅ **Caching**: In-memory caching (1 hour TTL) for improved performance  

## Deployment

For production deployment, consider:
- Setting `synchronize: false` in database config and using migrations
- Using environment variables for configuration
- Setting up process management (PM2, etc.)
- Configuring reverse proxy (nginx)
- Enabling HTTPS
- Setting up database backups

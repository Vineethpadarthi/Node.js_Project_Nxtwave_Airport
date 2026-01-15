# Airport Information API

A backend API system to retrieve airport information based on IATA codes. Built with Node.js, TypeScript, TypeORM, and SQLite.

## Features

- ✅ RESTful API endpoint to fetch airport details by IATA code
- ✅ Relational database design with Airport, City, and Country tables
- ✅ Single optimized query using TypeORM relations
- ✅ Input validation for IATA codes
- ✅ Comprehensive error handling
- ✅ Request/response logging
- ✅ Caching for improved performance
- ✅ TypeScript for type safety

## Project Structure

```
.
├── src/
│   ├── config/
│   │   └── database.ts          # TypeORM configuration
│   ├── entities/
│   │   ├── Airport.ts           # Airport entity
│   │   ├── City.ts              # City entity
│   │   └── Country.ts           # Country entity
│   ├── routes/
│   │   └── airportRoutes.ts     # API routes
│   ├── services/
│   │   └── airportService.ts    # Business logic
│   ├── scripts/
│   │   └── seed.ts              # Database seeding script
│   ├── utils/
│   │   ├── cache.ts             # Caching utilities
│   │   ├── errors.ts            # Error handling
│   │   ├── logger.ts            # Logging configuration
│   │   └── validation.ts        # Input validation
│   └── index.ts                 # Application entry point
├── package.json
├── tsconfig.json
└── README.md
```

## Database Schema

### Country Table
- `id` (Primary Key)
- `name`
- `country_code_two` (2-letter code)
- `country_code_three` (3-letter code)
- `mobile_code`
- `continent_id`

### City Table
- `id` (Primary Key)
- `name`
- `country_id` (Foreign Key → Country)
- `is_active`
- `lat` (latitude)
- `long` (longitude)

### Airport Table
- `id` (Primary Key)
- `icao_code`
- `iata_code` (Unique, 3-letter code)
- `name`
- `type`
- `latitude_deg`
- `longitude_deg`
- `elevation_ft`
- `city_id` (Foreign Key → City)

## Installation

1. **Clone the repository** (or navigate to the project directory)

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Build the project:**
   ```bash
   npm run build
   ```

4. **Seed the database with sample data:**
   ```bash
   npm run seed
   ```

5. **Start the server:**
   ```bash
   npm start
   ```

   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:3000` by default.

## API Endpoints

### GET /api/airport/:iata_code

Retrieves detailed information about an airport using the IATA code.

**Parameters:**
- `iata_code` (path parameter): The 3-letter IATA code of the airport (e.g., "AGR", "DEL", "JFK")

**Response Format:**
```json
{
  "airport": {
    "id": 145,
    "icao_code": "VIAG",
    "iata_code": "AGR",
    "name": "Agra Airport / Agra Air Force Station",
    "type": "medium_airport",
    "latitude_deg": 27.157683,
    "longitude_deg": 77.960942,
    "elevation_ft": 551,
    "address": {
      "city": {
        "id": 436,
        "name": "Agra",
        "country_id": 76,
        "is_active": true,
        "lat": 27.18,
        "long": 78.02
      },
      "country": {
        "id": 76,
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

**Example Requests:**
```bash
# Using curl
curl http://localhost:3000/api/airport/AGR

# Using fetch (JavaScript)
fetch('http://localhost:3000/api/airport/AGR')
  .then(res => res.json())
  .then(data => console.log(data));
```

**Error Responses:**
- `400 Bad Request`: Invalid IATA code format
- `404 Not Found`: Airport not found
- `500 Internal Server Error`: Server error

### GET /health

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### GET /

API information endpoint.

## Features Implementation

### ✅ Validation
- IATA code must be exactly 3 uppercase letters
- Returns meaningful error messages for invalid inputs

### ✅ Error Handling
- Custom error classes with appropriate HTTP status codes
- Graceful error responses with error details
- Comprehensive error logging

### ✅ Logging
- Winston logger configured with file and console transports
- Logs API requests, responses, errors, and performance metrics
- Separate log files for errors (`error.log`) and all logs (`combined.log`)

### ✅ Caching
- In-memory caching using `node-cache`
- Cache TTL: 1 hour (3600 seconds)
- Automatic cache invalidation
- Reduces database queries for frequently accessed airports

## Testing

### Sample IATA Codes (after seeding):
- `AGR` - Agra Airport, India
- `DEL` - Indira Gandhi International Airport, India
- `JFK` - John F. Kennedy International Airport, USA
- `TST` - Test Airport (without city/country)

### Test Examples:

```bash
# Valid request
curl http://localhost:3000/api/airport/AGR

# Invalid IATA code (too short)
curl http://localhost:3000/api/airport/AG

# Invalid IATA code (contains numbers)
curl http://localhost:3000/api/airport/AG1

# Non-existent airport
curl http://localhost:3000/api/airport/XXX
```

## Deployment

### Environment Variables
- `PORT`: Server port (default: 3000)
- `LOG_LEVEL`: Logging level (default: 'info')

### Deployment Options

#### Heroku
1. Create a Heroku app
2. Set buildpack: `heroku/nodejs`
3. Deploy: `git push heroku main`
4. Run migrations/seed: `heroku run npm run seed`

#### AWS/DigitalOcean
1. Build the project: `npm run build`
2. Start the server: `npm start`
3. Use PM2 or similar process manager for production
4. Set up reverse proxy (nginx) if needed

### Production Considerations
- Set `synchronize: false` in database config and use migrations
- Configure proper logging levels
- Set up database backups
- Use environment variables for sensitive data
- Enable HTTPS
- Configure CORS appropriately

## Development

### Scripts
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Start the production server
- `npm run dev` - Start development server with auto-reload
- `npm run seed` - Seed the database with sample data

### Code Quality
- TypeScript for type safety
- ESLint/Prettier (can be added)
- Structured error handling
- Comprehensive logging

## License

ISC

## Author

Airport Information API Development

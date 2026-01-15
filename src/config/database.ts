import { DataSource } from 'typeorm';
import { Country } from '../entities/Country';
import { City } from '../entities/City';
import { Airport } from '../entities/Airport';
import path from 'path';

export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: path.join(__dirname, '../../airport.db'),
  entities: [Country, City, Airport],
  synchronize: true, // Set to false in production, use migrations instead
  logging: false,
});

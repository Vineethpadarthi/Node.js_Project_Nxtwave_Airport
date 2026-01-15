import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { City } from './City';

@Entity('airport')
export class Airport {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 4, nullable: true, name: 'icao_code' })
  icao_code!: string | null;

  @Column({ type: 'varchar', length: 3, unique: true, name: 'iata_code' })
  iata_code!: string;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'varchar', length: 50 })
  type!: string;

  @Column({ type: 'decimal', precision: 10, scale: 7, name: 'latitude_deg' })
  latitude_deg!: number;

  @Column({ type: 'decimal', precision: 10, scale: 7, name: 'longitude_deg' })
  longitude_deg!: number;

  @Column({ type: 'integer', nullable: true, name: 'elevation_ft' })
  elevation_ft!: number | null;

  @Column({ type: 'integer', nullable: true, name: 'city_id' })
  city_id!: number | null;

  @ManyToOne(() => City, (city) => city.airports, { nullable: true })
  @JoinColumn({ name: 'city_id' })
  city!: City | null;
}

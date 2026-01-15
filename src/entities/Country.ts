import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { City } from './City';

@Entity('country')
export class Country {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'varchar', length: 2, name: 'country_code_two' })
  country_code_two!: string;

  @Column({ type: 'varchar', length: 3, name: 'country_code_three' })
  country_code_three!: string;

  @Column({ type: 'integer', name: 'mobile_code' })
  mobile_code!: number;

  @Column({ type: 'integer', name: 'continent_id' })
  continent_id!: number;

  @OneToMany(() => City, (city) => city.country)
  cities!: City[];
}

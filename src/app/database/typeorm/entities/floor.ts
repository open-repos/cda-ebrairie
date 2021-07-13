import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  BaseEntity,
  OneToMany,
} from "typeorm";
import { RessourceLocation } from "./ressourceLocation";

@Entity()
export class Floor extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number; //uuid:pour faire en sorte que l'id soit plus complexe

  @Column({ nullable: false })
  number: number;

  @OneToMany(
    () => RessourceLocation,
    (ressourceLocation) => ressourceLocation.floor
  )
  ressourceLocations: RessourceLocation[];
}

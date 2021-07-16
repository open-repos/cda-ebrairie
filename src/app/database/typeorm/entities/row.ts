import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  BaseEntity,
  OneToMany,
} from "typeorm";
import { RessourceLocation } from "./ressourceLocation";

@Entity({name: "shelf"})
export class Row extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number; //uuid:pour faire en sorte que l'id soit plus complexe

  @Column({ nullable: false })
  number: number;

  @OneToMany(
    () => RessourceLocation,
    (ressourceLocation) => ressourceLocation.row
  )
  ressourceLocations: RessourceLocation[];
}

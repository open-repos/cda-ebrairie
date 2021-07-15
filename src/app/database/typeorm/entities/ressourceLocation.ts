import { Entity, PrimaryGeneratedColumn, BaseEntity, ManyToOne, OneToOne, JoinColumn } from "typeorm";
import { Row } from "./row";
import { Floor } from "./floor";
import { Ressource } from "./ressource";

@Entity()
export class RessourceLocation extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Floor, (floor) => floor.ressourceLocations, { eager: true })
  floor: Floor;

  @ManyToOne(() => Row, (row) => row.ressourceLocations, { eager: true })
  row: Row;

  @OneToOne(() => Ressource, {eager: true})
  @JoinColumn()
  ressource: Ressource
}

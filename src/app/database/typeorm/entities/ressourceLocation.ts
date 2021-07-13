import { Entity, PrimaryGeneratedColumn, BaseEntity, ManyToOne } from "typeorm";
import { Row } from "./row";
import { Floor } from "./floor";

@Entity()
export class RessourceLocation extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id: number; //uuid:pour faire en sorte que l'id soit plus complexe

  @ManyToOne(() => Floor, (floor) => floor.ressourceLocations, { eager: true })
  floor: Floor;

  @ManyToOne(() => Row, (row) => row.ressourceLocations, { eager: true })
  row: Row;
}

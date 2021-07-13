import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  BaseEntity,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { Type } from "./type";
import { Ressource } from "./ressource";

@Entity()
export class Category extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  categoryName: string;

  @ManyToOne(() => Type, (type) => type.categories, { eager: true })
  type: Type;

  @OneToMany(() => Ressource, (ressource) => ressource.category)
  ressources: Ressource[];
}

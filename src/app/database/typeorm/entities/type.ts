import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  BaseEntity,
  OneToMany,
} from "typeorm";
import { Ressource } from "./ressource";
import { Category } from "./category";

@Entity()
export class Type extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  typeName: string;

  @OneToMany(() => Ressource, (ressource) => ressource.type)
  ressources: Ressource[];

  @OneToMany(() => Category, (category) => category.type)
  categories: Category[];
}

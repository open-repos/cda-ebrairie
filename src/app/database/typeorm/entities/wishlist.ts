import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  BaseEntity,
  ManyToOne,
} from "typeorm";
import { Member } from "./member";
import { Ressource } from "./ressource";

@Entity()
export class Wishlist extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  date: Date;

  @ManyToOne(() => Member, (member) => member.wishlists, { eager: true })
  member: Member;

  @ManyToOne(() => Ressource, (ressource) => ressource.wishlists, {
    eager: true,
  })
  ressource: Ressource;
}

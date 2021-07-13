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
export class Borrowing extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  date: Date;

  @Column({ nullable: false })
  ongoing: boolean;

  @ManyToOne(() => Member, (member) => member.borrowings, { eager: true })
  member: Member;

  @ManyToOne(() => Ressource, (ressource) => ressource.borrowings, {
    eager: true,
  })
  ressource: Ressource;
}

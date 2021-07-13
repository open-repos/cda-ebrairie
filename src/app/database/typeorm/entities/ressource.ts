import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  BaseEntity,
  OneToMany,
  ManyToOne,
} from "typeorm";
import { Borrowing } from "./borrowing";
import { Wishlist } from "./wishlist";
import { Author } from "./author";
import { Type } from "./type";
import { Category } from "./category";

@Entity()
export class Ressource extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  title: string;

  @Column({ nullable: false })
  quantity: number;

  @OneToMany(() => Borrowing, (borrowing) => borrowing.ressource)
  borrowings: Borrowing[];

  @OneToMany(() => Wishlist, (wishlist) => wishlist.ressource)
  wishlists: Wishlist[];

  @ManyToOne(() => Author, (author) => author.ressources, { eager: true })
  author: Author;

  @ManyToOne(() => Type, (type) => type.ressources, { eager: true })
  type: Type;

  @ManyToOne(() => Category, (category) => category.ressources, { eager: true })
  category: Category;
}

import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  BaseEntity,
  OneToMany,
} from "typeorm";
import { Borrowing } from "./borrowing";
import { Wishlist } from "./wishlist";

@Entity()
export class Member extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id: number; //uuid:pour faire en sorte que l'id soit plus complexe

  @Column({ nullable: false })
  firstName: string;

  @Column({ nullable: false })
  lastName: string;

  @Column({ unique: true, nullable: false })
  email: string;

  @Column({ nullable: false })
  password: string;

  @Column()
  isAdmin: boolean;

  @OneToMany(() => Borrowing, (borrowing) => borrowing.member)
  borrowings: Borrowing[];

  @OneToMany(() => Wishlist, (wishlist) => wishlist.member)
  wishlists: Wishlist[];
}

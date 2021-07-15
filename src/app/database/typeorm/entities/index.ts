import { Author } from "./author";
import { Borrowing } from "./borrowing";
import { Category } from "./category";
import { Floor } from "./floor";
import { Member } from "./member";
import { Ressource } from "./ressource";
import { RessourceLocation } from "./ressourceLocation";
import { Row } from "./row";
import { Type } from "./type";
import { Wishlist } from "./wishlist";
import { User } from "./user";

const entities = [
  Author,
  Borrowing,
  Category,
  Floor,
  Member,
  Ressource,
  RessourceLocation,
  Row,
  Type,
  Wishlist,
  User,
];

const entitiesObject = {
  Author,
  Borrowing,
  Category,
  Floor,
  Member,
  Ressource,
  RessourceLocation,
  Row,
  Type,
  Wishlist,
  User,
};

export { entities, entitiesObject };

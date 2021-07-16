import { Router } from "express";
import { authorRouter } from "../../modules/author/authorRouter";
import { typeRouter } from "../../modules/type/typeRouter"
import { categoryRouter } from "../../modules/category/categoryRouter"
import { ressourceRouter } from "../../modules/ressource/ressourceRouter"
import { memberRouter } from "../../modules/member/memberRouter";
import { borrowingRouter } from "../../modules/borrowing/borrowingRouter"
import { wishlistRouter } from "../../modules/wishlist/wishlistRouter"
import { floorRouter } from "../../modules/floor/floorRouter"
import { rowRouter } from "../../modules/row/rowRouter"
import { ressourceLocationRouter } from "../../modules/ressourceLocation/ressourceLocationRouter"


const v1Router: Router = Router();

v1Router.use('/members', memberRouter)
v1Router.use('/authors',authorRouter)
v1Router.use('/types', typeRouter)
v1Router.use('/categories', categoryRouter)
v1Router.use('/ressources', ressourceRouter)
v1Router.use('/borrowings', borrowingRouter)
v1Router.use('/wishlists', wishlistRouter)
v1Router.use('/floors', floorRouter)
v1Router.use('/rows', rowRouter)
v1Router.use('/ressource-locations', ressourceLocationRouter)


export { v1Router };

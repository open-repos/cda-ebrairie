import { Router } from "express";
import { authorRouter } from "../../modules/author/authorRouter";
import { typeRouter } from "../../modules/type/typeRouter"
import { categoryRouter } from "../../modules/category/categoryRouter"
import { ressourceRouter } from "../../modules/ressource/ressourceRouter"
import { memberRouter } from "../../modules/member/memberRouter";

const v1Router: Router = Router();

v1Router.use('/members', memberRouter)
v1Router.use('/authors',authorRouter)
v1Router.use('/types', typeRouter)
v1Router.use('/categories', categoryRouter)
v1Router.use('/ressources', ressourceRouter)


export { v1Router };

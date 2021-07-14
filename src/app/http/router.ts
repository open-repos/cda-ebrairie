import { Router } from "express";
// import { memberRouter } from '../../../modules/member/memberRouter'
// import { authorRouter } from "../../../modules/author/authorRouter";
import { typeRouter } from "../../modules/type/typeRouter"

const v1Router: Router = Router();

// v1Router.use('/members', memberRouter)
// v1Router.use('/authors',authorRouter)
v1Router.use('/types', typeRouter)

export { v1Router };

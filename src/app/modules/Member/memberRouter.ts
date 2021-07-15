import { Router } from "express";
import { createMemberController } from "./memberCases/createMember/index";
import { loginController } from "./memberCases/login/index";

const userRouter: Router = Router();

//Create
userRouter.post("/", (req, res) => createMemberController.execute(req, res));

//Authenticate
userRouter.post("/authenticate", (req, res) =>
  loginController.execute(req, res)
);

export { userRouter };

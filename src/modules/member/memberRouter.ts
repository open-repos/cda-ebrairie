import { Router } from "express";
import { createMemberController } from "./useCases/createMember/index";
import { loginController } from "./useCases/login/index";
// import { getMemberByIdController } from "./useCase/getMemberById/index";

const memberRouter: Router = Router();

//Create
memberRouter.post("/", (req, res) => createMemberController.execute(req, res));

//Authenticate
memberRouter.post("/authenticate", (req, res) =>
  loginController.execute(req, res)
);

// memberRouter.get("/:id", (req, res) =>
//   getMemberByIdController.execute(req, res)
// );

export { memberRouter };

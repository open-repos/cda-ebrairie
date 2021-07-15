import { entitiesObject } from "../../../../app/database/typeorm/entities";

import { MemberRepo } from "../../memberRepo";
// import { authService } from '../../services';

import { Login } from "./login";
import { LoginController } from "./loginController";

const memberRepo = new MemberRepo(entitiesObject);
const login = new Login(memberRepo);
const loginController = new LoginController(login);

export { login, loginController };

import { entitiesObject } from "../../../../app/database/typeorm/entities";
import { MemberRepo } from "../../memberRepo";
import { CreateMember } from "./createMember";
import { CreateMemberController } from "./createMemberController";

//Je construit mon repo avec les entités dont j'ai besoin
const memberRepo = new MemberRepo(entitiesObject);
const createMember = new CreateMember(memberRepo);
const createMemberController = new CreateMemberController(createMember);

export { createMember, createMemberController };

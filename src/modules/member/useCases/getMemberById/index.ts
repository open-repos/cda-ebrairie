import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { MemberRepo } from '../../memberRepo'
import { GetMemberById } from './getMemberById'
import { GetMemberByIdController } from './getMemberByIdController'

const memberRepo = new MemberRepo(entitiesObject)
const getMemberById = new GetMemberById(memberRepo)
const getMemberByIdController = new GetMemberByIdController(getMemberById)

export { getMemberById, getMemberByIdController }
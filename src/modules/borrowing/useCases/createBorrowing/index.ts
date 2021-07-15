import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { BorrowingRepo } from '../../borrowingRepo'
import { CreateBorrowing } from './createBorrowing'
import { CreateBorrowingController } from './createBorrowingController'
import { MemberRepo } from "../../../member/memberRepo"
import { RessourceRepo } from '../../../ressource/ressourceRepo'

const borrowingRepo = new BorrowingRepo(entitiesObject)
const memberRepo = new MemberRepo(entitiesObject)
const ressourceRepo = new RessourceRepo(entitiesObject)
const createBorrowing = new CreateBorrowing(borrowingRepo, memberRepo, ressourceRepo)
const createBorrowingController = new CreateBorrowingController(createBorrowing)

export { createBorrowing, createBorrowingController }
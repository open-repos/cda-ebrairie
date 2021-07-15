import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { BorrowingRepo } from '../../borrowingRepo'
import { GetBorrowingsOngoing } from './getBorrowingsOngoing'
import { GetBorrowingsOngoingController } from './getBorrowingsOngoingController'

const borrowingRepo = new BorrowingRepo(entitiesObject)
const getBorrowingsOngoing = new GetBorrowingsOngoing(borrowingRepo)
const getBorrowingsOngoingController = new GetBorrowingsOngoingController(getBorrowingsOngoing)

export { getBorrowingsOngoing, getBorrowingsOngoingController }
import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { BorrowingRepo } from '../../borrowingRepo'
import { GetBorrowingById } from './getBorrowingById'
import { GetBorrowingByIdController } from './getBorrowingByIdController'

const borrowingRepo = new BorrowingRepo(entitiesObject)
const getBorrowingById = new GetBorrowingById(borrowingRepo)
const getBorrowingByIdController = new GetBorrowingByIdController(getBorrowingById)

export { getBorrowingById, getBorrowingByIdController }
import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { BorrowingRepo } from '../../borrowingRepo'
import { UpdateBorrowing } from './updateBorrowing'
import { UpdateBorrowingController } from './updateBorrowingController'


//Je construit mon repo avec les entités dont j'ai besoin
const borrowingRepo = new BorrowingRepo(entitiesObject)
const updateBorrowing = new UpdateBorrowing(borrowingRepo)
const updateBorrowingController = new UpdateBorrowingController(updateBorrowing, borrowingRepo)

export { updateBorrowing, updateBorrowingController }
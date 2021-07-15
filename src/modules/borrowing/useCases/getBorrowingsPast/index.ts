import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { BorrowingRepo } from '../../borrowingRepo'
import { GetBorrowingsPast } from './getBorrowingsPast'
import { GetBorrowingsPastController } from './getBorrowingsPastController'

const borrowingRepo = new BorrowingRepo(entitiesObject)
const getBorrowingsPast = new GetBorrowingsPast(borrowingRepo)
const getBorrowingsPastController = new GetBorrowingsPastController(getBorrowingsPast)

export { getBorrowingsPast, getBorrowingsPastController }
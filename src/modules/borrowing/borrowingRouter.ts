import { Router } from 'express'
import { createBorrowingController } from "./useCases/createBorrowing"
import { getBorrowingsOngoingController } from "./useCases/getBorrowingsOngoing"
import { getBorrowingsPastController } from "./useCases/getBorrowingsPast"
// import { getBorrowingsController } from "./useCases/getBorrowings"
import { getBorrowingByIdController } from "./useCases/getBorrowingById"
// import { deleteBorrowingController } from "./useCases/deleteBorrowing"
import { updateBorrowingController } from "./useCases/updateBorrowing"

const borrowingRouter: Router = Router();

// borrowingRouter.get('/', (req, res) => getBorrowingsController.execute(req, res))
borrowingRouter.get('/:id', (req, res) => getBorrowingByIdController.execute(req, res))
borrowingRouter.post('/', (req, res) => createBorrowingController.execute(req, res))
borrowingRouter.get('/ongoing/:member', (req, res) => getBorrowingsOngoingController.execute(req, res))
borrowingRouter.get('/past/:member', (req, res) => getBorrowingsPastController.execute(req, res))
// borrowingRouter.delete('/:id', (req, res) => deleteBorrowingController.execute(req, res))
borrowingRouter.put('/:id', (req, res) => updateBorrowingController.execute(req, res))

export { borrowingRouter }
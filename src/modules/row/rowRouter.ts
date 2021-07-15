import { Router } from 'express'
import { createRowController } from "./useCases/createRow"
// import { getRowsController } from "./useCases/getRows"
import { getRowByIdController } from "./useCases/getRowById"
// import { deleteRowController } from "./useCases/deleteRow"
// import { updateRowController } from "./useCases/updateRow"

const rowRouter: Router = Router();

// rowRouter.get('/', (req, res) => getRowsController.execute(req, res))
rowRouter.get('/:id', (req, res) => getRowByIdController.execute(req, res))
rowRouter.post('/', (req, res) => createRowController.execute(req, res))
// rowRouter.delete('/:id', (req, res) => deleteRowController.execute(req, res))
// rowRouter.put('/:id', (req, res) => updateRowController.execute(req, res))

export { rowRouter }
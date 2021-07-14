import { Router } from 'express'
import { createTypeController } from "./useCases/createType"
// import { getTypesController } from "./useCases/getTypes"
// import { getTypeByIdController } from "./useCases/getTypeById"
// import { deleteTypeController } from "./useCases/deleteType"
// import { updateTypeController } from "./useCases/updateType"

const typeRouter: Router = Router();

// typeRouter.get('/', (req, res) => getTypesController.execute(req, res))
// typeRouter.get('/:id', (req, res) => getTypeByIdController.execute(req, res))
typeRouter.post('/', (req, res) => createTypeController.execute(req, res))
// typeRouter.delete('/:id', (req, res) => deleteTypeController.execute(req, res))
// typeRouter.put('/:id', (req, res) => updateTypeController.execute(req, res))

export { typeRouter }
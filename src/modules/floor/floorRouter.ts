import { Router } from 'express'
import { createFloorController } from "./useCases/createFloor"
// import { getFloorsController } from "./useCases/getFloors"
import { getFloorByIdController } from "./useCases/getFloorById"
// import { deleteFloorController } from "./useCases/deleteFloor"
// import { updateFloorController } from "./useCases/updateFloor"

const floorRouter: Router = Router();

// floorRouter.get('/', (req, res) => getFloorsController.execute(req, res))
floorRouter.get('/:id', (req, res) => getFloorByIdController.execute(req, res))
floorRouter.post('/', (req, res) => createFloorController.execute(req, res))
// floorRouter.delete('/:id', (req, res) => deleteFloorController.execute(req, res))
// floorRouter.put('/:id', (req, res) => updateFloorController.execute(req, res))

export { floorRouter }
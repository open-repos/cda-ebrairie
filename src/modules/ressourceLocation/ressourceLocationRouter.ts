import { Router } from 'express'
import { createRessourceLocationController } from "./useCases/createRessourceLocation"
// import { getRessourceLocationsController } from "./useCases/getRessourceLocations"
// import { getRessourceLocationByIdController } from "./useCases/getRessourceLocationById"
import { getLocationByRessourceController } from "./useCases/getLocationByRessource"
// import { deleteRessourceLocationController } from "./useCases/deleteRessourceLocation"
// import { updateRessourceLocationController } from "./useCases/updateRessourceLocation"

const ressourceLocationRouter: Router = Router();

// ressourceLocationRouter.get('/', (req, res) => getRessourceLocationsController.execute(req, res))
// ressourceLocationRouter.get('/:id', (req, res) => getRessourceLocationByIdController.execute(req, res))
ressourceLocationRouter.get('/ressource/:ressource', (req, res) => getLocationByRessourceController.execute(req, res))
ressourceLocationRouter.post('/', (req, res) => createRessourceLocationController.execute(req, res))
// ressourceLocationRouter.delete('/:id', (req, res) => deleteRessourceLocationController.execute(req, res))
// ressourceLocationRouter.put('/:id', (req, res) => updateRessourceLocationController.execute(req, res))

export { ressourceLocationRouter }
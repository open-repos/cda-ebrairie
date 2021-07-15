import { Router } from 'express'
import { createRessourceController } from "./useCases/createRessource"
import { getRessourcesController } from "./useCases/getRessources"
import { getRessourceByIdController } from "./useCases/getRessourceById"
import { getRessourcesByCategoryController } from "./useCases/getRessourcesByCategory"
import { getRessourcesByTypeController } from "./useCases/getRessourcesByType"
// import { deleteRessourceController } from "./useCases/deleteRessource"
// import { updateRessourceController } from "./useCases/updateRessource"

const ressourceRouter: Router = Router();


ressourceRouter.get('/', (req, res) => getRessourcesController.execute(req, res))
ressourceRouter.get('/:id', (req, res) => getRessourceByIdController.execute(req, res))
ressourceRouter.post('/', (req, res) => createRessourceController.execute(req, res))
ressourceRouter.get('/category/:category', (req, res) => getRessourcesByCategoryController.execute(req, res))
ressourceRouter.get('/type/:type', (req, res) => getRessourcesByTypeController.execute(req, res))
// ressourceRouter.delete('/:id', (req, res) => deleteRessourceController.execute(req, res))
// ressourceRouter.put('/:id', (req, res) => updateRessourceController.execute(req, res))

export { ressourceRouter }
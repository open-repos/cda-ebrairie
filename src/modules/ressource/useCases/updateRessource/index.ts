import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { RessourceRepo } from '../../ressourceRepo'
import { UpdateRessource } from './updateRessource'
import { UpdateRessourceController } from './updateRessourceController'


//Je construit mon repo avec les entités dont j'ai besoin
const ressourceRepo = new RessourceRepo(entitiesObject)
const updateRessource = new UpdateRessource(ressourceRepo)
const updateRessourceController = new UpdateRessourceController(updateRessource)

export { updateRessource, updateRessourceController }
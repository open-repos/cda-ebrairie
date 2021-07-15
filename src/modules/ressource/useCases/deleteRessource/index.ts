import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { RessourceRepo } from '../../ressourceRepo'
import { DeleteRessource } from './deleteRessource'
import { DeleteRessourceController } from './deleteRessourceController'

const ressourceRepo = new RessourceRepo(entitiesObject)
const deleteRessource = new DeleteRessource(ressourceRepo)
const deleteRessourceController = new DeleteRessourceController(deleteRessource)

export { deleteRessource, deleteRessourceController }
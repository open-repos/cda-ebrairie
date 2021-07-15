import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { RessourceRepo } from '../../ressourceRepo'
import { GetRessourceById } from './getRessourceById'
import { GetRessourceByIdController } from './getRessourceByIdController'

const ressourceRepo = new RessourceRepo(entitiesObject)
const getRessourceById = new GetRessourceById(ressourceRepo)
const getRessourceByIdController = new GetRessourceByIdController(getRessourceById)

export { getRessourceById, getRessourceByIdController }
import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { RessourceRepo } from '../../ressourceRepo'
import { GetRessourcesByType } from './getRessourcesByType'
import { GetRessourcesByTypeController } from './getRessourcesByTypeController'

const ressourceRepo = new RessourceRepo(entitiesObject)
const getRessourcesByType = new GetRessourcesByType(ressourceRepo)
const getRessourcesByTypeController = new GetRessourcesByTypeController(getRessourcesByType)

export { getRessourcesByType, getRessourcesByTypeController }
import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { RessourceRepo } from '../../ressourceRepo'
import { GetRessourcesByCategory } from './getRessourcesByCategory'
import { GetRessourcesByCategoryController } from './getRessourcesByCategoryController'

const ressourceRepo = new RessourceRepo(entitiesObject)
const getRessourcesByCategory = new GetRessourcesByCategory(ressourceRepo)
const getRessourcesByCategoryController = new GetRessourcesByCategoryController(getRessourcesByCategory)

export { getRessourcesByCategory, getRessourcesByCategoryController }
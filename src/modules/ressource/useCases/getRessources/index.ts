import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { RessourceRepo } from '../../ressourceRepo'
import { GetRessources } from './getRessources'
import { GetRessourcesController } from './getRessourcesController'


const ressourceRepo = new RessourceRepo(entitiesObject)
const getRessources = new GetRessources(ressourceRepo)
const getRessourcesController = new GetRessourcesController(getRessources)

export { getRessources, getRessourcesController }
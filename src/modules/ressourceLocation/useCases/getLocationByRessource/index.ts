import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { RessourceLocationRepo } from '../../ressourceLocationRepo'
import { GetLocationByRessource } from './getLocationByRessource'
import { GetLocationByRessourceController } from './getLocationByRessourceController'

const ressourceLocationRepo = new RessourceLocationRepo(entitiesObject)
const getLocationByRessource = new GetLocationByRessource(ressourceLocationRepo)
const getLocationByRessourceController = new GetLocationByRessourceController(getLocationByRessource)

export { getLocationByRessource, getLocationByRessourceController }
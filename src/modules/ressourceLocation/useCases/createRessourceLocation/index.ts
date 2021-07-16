import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { RessourceLocationRepo } from '../../ressourceLocationRepo'
import { CreateRessourceLocation } from './createRessourceLocation'
import { CreateRessourceLocationController } from './createRessourceLocationController'
import { RessourceRepo } from "../../../ressource/ressourceRepo"
import { FloorRepo } from '../../../floor/floorRepo'
import { RowRepo } from '../../../row/rowRepo'

const ressourceLocationRepo = new RessourceLocationRepo(entitiesObject)
const ressourceRepo = new RessourceRepo(entitiesObject)
const floorRepo = new FloorRepo(entitiesObject)
const rowRepo = new RowRepo(entitiesObject)
const createRessourceLocation = new CreateRessourceLocation(ressourceLocationRepo, ressourceRepo, floorRepo, rowRepo)
const createRessourceLocationController = new CreateRessourceLocationController(createRessourceLocation)

export { createRessourceLocation, createRessourceLocationController }
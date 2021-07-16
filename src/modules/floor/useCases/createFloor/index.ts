import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { FloorRepo } from '../../floorRepo'
import { CreateFloor } from './createFloor'
import { CreateFloorController } from './createFloorController'

const floorRepo = new FloorRepo(entitiesObject)
const createFloor = new CreateFloor(floorRepo)
const createFloorController = new CreateFloorController(createFloor)

export { createFloor, createFloorController }
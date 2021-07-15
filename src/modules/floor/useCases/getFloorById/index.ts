import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { FloorRepo } from '../../floorRepo'
import { GetFloorById } from './getFloorById'
import { GetFloorByIdController } from './getFloorByIdController'

const floorRepo = new FloorRepo(entitiesObject)
const getFloorById = new GetFloorById(floorRepo)
const getFloorByIdController = new GetFloorByIdController(getFloorById)

export { getFloorById, getFloorByIdController }
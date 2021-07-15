import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { TypeRepo } from '../../typeRepo'
import { GetTypeById } from './getTypeById'
import { GetTypeByIdController } from './getTypeByIdController'

const typeRepo = new TypeRepo(entitiesObject)
const getTypeById = new GetTypeById(typeRepo)
const getTypeByIdController = new GetTypeByIdController(getTypeById)

export { getTypeById, getTypeByIdController }
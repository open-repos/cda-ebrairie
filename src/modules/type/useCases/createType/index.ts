import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { TypeRepo } from '../../typeRepo'
import { CreateType } from './createType'
import { CreateTypeController } from './createTypeController'

const typeRepo = new TypeRepo(entitiesObject)
const createType = new CreateType(typeRepo)
const createTypeController = new CreateTypeController(createType)

export { createType, createTypeController }
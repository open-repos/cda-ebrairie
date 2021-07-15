import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { RowRepo } from '../../rowRepo'
import { GetRowById } from './getRowById'
import { GetRowByIdController } from './getRowByIdController'

const rowRepo = new RowRepo(entitiesObject)
const getRowById = new GetRowById(rowRepo)
const getRowByIdController = new GetRowByIdController(getRowById)

export { getRowById, getRowByIdController }